import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import '../css/Cart.css';

const Cart = () => {
  const { cartItems, removeSelectedItems, increaseQuantity, decreaseQuantity } = useCart();
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const navigate = useNavigate();

  // 장바구니 아이템 선택 토글
  const toggleItemSelection = (cartId) => {
    setSelectedItems((prevSelected) =>
      prevSelected.includes(cartId)
        ? prevSelected.filter((itemCartId) => itemCartId !== cartId)
        : [...prevSelected, cartId]
    );
  };

  // 전체 선택 토글
  const toggleSelectAll = () => {
    const allSelected = !selectAll;
    setSelectAll(allSelected);
    setSelectedItems(allSelected ? cartItems.map((item) => item.cart_id) : []);
  };

  // 수량 증가 핸들러
  const handleIncreaseQuantity = async (cartId) => {
    try {
      const item = cartItems.find((item) => item.cart_id === cartId);
      if (item.quantity < item.product_quantity) {
        await increaseQuantity(cartId);
      } else {
        alert(`최대 주문 가능 수량은 ${item.product_quantity}개 입니다.`);
      }
    } catch (error) {
      console.error('수량 증가 중 오류:', error);
    }
  };

  // 수량 감소 핸들러
  const handleDecreaseQuantity = async (cartId) => {
    try {
      await decreaseQuantity(cartId);
    } catch (error) {
      console.error('수량 감소 중 오류:', error);
    }
  };

  // 선택된 상품 결제 처리
  const handleCheckoutSelected = () => {
    if (selectedItems.length === 0) {
      alert('선택한 상품이 없습니다.');
      return;
    }
    navigate('/checkout', { state: { selectedItems } });
  };

  // 전체 상품 결제 처리
  const handleCheckoutAll = () => {
    navigate('/checkout', { state: { selectedItems: cartItems.map(item => item.cart_id) } });
  };

  // 선택된 상품 삭제
  const handleRemoveSelected = () => {
    removeSelectedItems(selectedItems);
    setSelectedItems([]);
    setSelectAll(false);
  };

  // 총 금액 계산
  const totalAmount = selectedItems.reduce((total, cartId) => {
    const item = cartItems.find((item) => item.cart_id === cartId);
    return item ? total + item.price * item.quantity : total;
  }, 0);

  // 이미지 로드 함수
  const getItemImage = (imageUrl) => {
    try {
      return require(`../images/${imageUrl}`);
    } catch (error) {
      console.error('이미지 로드 실패:', imageUrl);
      return '';
    }
  };

  return (
    <div className="cart-container">
      <h2 className="cart-title">장바구니</h2>
      {cartItems.length === 0 ? (
        <p>장바구니가 비어 있습니다.</p>
      ) : (
        <div>
          <div className="select-all">
            <input
              type="checkbox"
              checked={selectAll}
              onChange={toggleSelectAll}
            />
            <span>전체 선택</span>
          </div>
          <ul className="cart-list">
            {cartItems.map((item) => (
              <li key={`${item.cart_id}-${item.product_id}`} className="cart-item">
                <input
                  type="checkbox"
                  checked={selectedItems.includes(item.cart_id)}
                  onChange={() => toggleItemSelection(item.cart_id)}
                />
                {item.image_url && (
                  <img
                    src={getItemImage(item.image_url)}
                    alt={item.product_name || '상품 이미지'}
                  />
                )}
                <div className="cart-item-details">
                  <h3>{item.product_name || item.name}</h3>
                  <p>가격: {item.price?.toLocaleString()}원</p>
                  <p>색상: {item.selected_color || '기본색상'}</p>
                  <div className="quantity-control">
                    <button onClick={() => handleDecreaseQuantity(item.cart_id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => handleIncreaseQuantity(item.cart_id)}>+</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="remove-selected-section">
            <button onClick={handleRemoveSelected}>선택한 상품 삭제</button>
          </div>
          <div className="total-amount">
            <h3>총 금액: {totalAmount.toLocaleString()}원</h3>
          </div>
          <div className="checkout-section">
            <button onClick={handleCheckoutSelected}>선택한 상품 구매</button>
            <button onClick={handleCheckoutAll}>전체 상품 구매</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;