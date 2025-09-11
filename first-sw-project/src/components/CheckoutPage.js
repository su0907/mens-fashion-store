import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import AddressInput from './AddressInput';
import '../css/CheckoutPage.css';

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartItems, removeSelectedItems } = useCart();

  const [checkoutItems, setCheckoutItems] = useState([]);
  const [shippingInfo, setShippingInfo] = useState({
    name: '',
    address: '',
    phone: '',
    message: ''
  });
  const [postcode, setPostcode] = useState('');

  useEffect(() => {
    // Kakao SDK 초기화
    if (window.Kakao && !window.Kakao.isInitialized()) {
      window.Kakao.init(process.env.REACT_APP_KAKAO_APP_KEY);
    }

    const selectedItems = location.state?.selectedItems || [];
    if (selectedItems.length > 0) {
      const itemsToCheckout = cartItems.filter(item =>
        selectedItems.includes(item.cart_id)
      );

      const formattedItems = itemsToCheckout.map(item => ({
        ...item,
        image: (() => {
          try {
            return require(`../images/${item.image_url}`);
          } catch {
            return null;
          }
        })()
      }));

      setCheckoutItems(formattedItems);
      console.log('체크아웃 아이템 설정:', formattedItems); // 디버깅 로그
    }
  }, [cartItems, location.state]);

  const totalAmount = checkoutItems.reduce((total, item) =>
    total + item.price * item.quantity, 0
  );

  const handleShippingInfoChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddressChange = (address) => {
    setShippingInfo((prev) => ({ ...prev, address }));
  };

  const handlePostcodeChange = (postcode) => {
    setPostcode(postcode);
  };

  const initKakaoPay = async (checkoutItems, shippingInfo) => {
    try {
      console.log('체크아웃 아이템:', checkoutItems); // 디버깅 로그
      console.log('총 결제 금액:', totalAmount); // 디버깅 로그

      const requestData = {
        totalAmount: totalAmount,
        orderItems: checkoutItems.map(item => ({
          name: item.product_name || item.name,
          quantity: item.quantity,
          price: item.price
        })),
        userInfo: shippingInfo
      };

      console.log('서버로 보내는 데이터:', requestData); // 디버깅 로그

      const response = await fetch('http://localhost:5001/api/payment/kakaopay', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(requestData)
      });

      const data = await response.json();
      console.log('서버 응답:', data); // 디버깅 로그
      
      if (!response.ok) {
        throw new Error(data.error || '결제 요청 실패');
      }

      if (!data.next_redirect_pc_url) {
        throw new Error('결제 페이지 URL이 없습니다.');
      }

      // 카카오페이 결제 페이지로 리다이렉션
      window.location.href = data.next_redirect_pc_url;
      
    } catch (error) {
      console.error('카카오페이 결제 초기화 실패:', error);
      alert('결제 초기화에 실패했습니다. 다시 시도해주세요.');
      throw error;
    }
  };

  const handleSubmit = async () => {
    if (!shippingInfo.name.trim() || !shippingInfo.address.trim() || !shippingInfo.phone.trim()) {
      alert('배송 정보를 모두 입력해 주세요.');
      return;
    }

    if (checkoutItems.length === 0) {
      alert('결제할 상품이 없습니다.');
      return;
    }

    if (totalAmount <= 0) {
      alert('결제 금액이 올바르지 않습니다.');
      return;
    }

    try {
      console.log('결제 시작 - 체크아웃 아이템:', checkoutItems); // 디버깅 로그
      const token = localStorage.getItem('token');
      const updatePromises = checkoutItems.map(item =>
        fetch(`http://localhost:5001/api/products/${item.product_id}/stock`, {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            quantity: item.quantity
          }),
        })
      );

      await Promise.all(updatePromises);
      const cartIdsToRemove = checkoutItems.map(item => item.cart_id);
      await removeSelectedItems(cartIdsToRemove);

      // 카카오페이 결제 초기화
      await initKakaoPay(checkoutItems, shippingInfo);
    } catch (error) {
      console.error('결제 처리 중 오류가 발생했습니다:', error);
      alert('결제 처리 중 오류가 발생했습니다. 다시 시도해주세요.');
    }
  };

  return (
    <div className="checkout-page">
      <h2>결제 페이지</h2>

      <section className="section order-summary">
        <h3>주문 내역</h3>
        <table className="order-table">
          <thead>
            <tr>
              <th>이미지</th>
              <th>상품 정보</th>
              <th>판매가</th>
              <th>수량</th>
              <th>합계</th>
            </tr>
          </thead>
          <tbody>
            {checkoutItems.map((item) => (
              <tr key={item.cart_id}>
                <td>
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="product-image"
                    />
                  )}
                </td>
                <td>{item.name || item.product_name}</td>
                <td>{item.price?.toLocaleString()}원</td>
                <td>{item.quantity}</td>
                <td>{(item.price * item.quantity).toLocaleString()}원</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="section shipping-info">
        <h3>배송 정보</h3>
        <table className="shipping-info-table">
          <tbody>
            <tr>
              <td><label>받으시는 분</label></td>
              <td>
                <input
                  type="text"
                  name="name"
                  value={shippingInfo.name}
                  onChange={handleShippingInfoChange}
                  placeholder="이름을 입력하세요"
                  className="checkout-input"
                />
              </td>
            </tr>
            <tr>
              <td><label>주소</label></td>
              <td>
                <AddressInput
                  address={shippingInfo.address}
                  postcode={postcode}
                  onAddressChange={handleAddressChange}
                  onPostcodeChange={handlePostcodeChange}
                />
              </td>
            </tr>
            <tr>
              <td><label>휴대전화</label></td>
              <td>
                <input
                  type="text"
                  name="phone"
                  value={shippingInfo.phone}
                  onChange={handleShippingInfoChange}
                  placeholder="전화번호를 입력하세요"
                  className="checkout-input"
                />
              </td>
            </tr>
            <tr>
              <td><label>배송 메시지</label></td>
              <td>
                <textarea
                  name="message"
                  value={shippingInfo.message}
                  onChange={handleShippingInfoChange}
                  placeholder="배송 메시지를 입력하세요"
                  className="checkout-input"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="section payment-info">
        <h3>결제 수단</h3>
        <p>현재는 카카오페이로만 결제가 가능합니다.</p>
        <div className="total-amount">
          <h3>총 금액: {totalAmount.toLocaleString()}원</h3>
        </div>
        <button className="checkout-submit-button" onClick={handleSubmit}>
          결제하기
        </button>
      </section>
    </div>
  );
};

export default CheckoutPage;