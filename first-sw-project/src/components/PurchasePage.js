import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import '../css/PurchasePage.css';

const PurchasePage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart, userId } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('');
  const [loading, setLoading] = useState(true);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`http://localhost:5001/api/products/${productId}`);
        if (!response.ok) throw new Error('상품을 불러오는 데 실패했습니다.');
        const data = await response.json();
    
        const formattedProduct = {
          product_id: parseInt(data.product_id),
          name: data.name || '',
          description: data.description || '',
          price: parseFloat(data.price) || 0,
          quantity: parseInt(data.quantity) || 0,
          colors: data.color ? data.color.split(',').map(c => c.trim()) : [],
          image: require(`../images/${data.image_url}`),
          image_url: data.image_url  // image_url도 저장
        };
    
        setProduct(formattedProduct);
      } catch (error) {
        console.error('상품 정보 불러오기 실패:', error);
        setToastMessage('상품 정보를 불러오는데 실패했습니다.');
        setShowToast(true);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0 && value <= product.quantity) {
      setQuantity(value);
    } else if (value > product.quantity) {
      setQuantity(product.quantity);
      setToastMessage(`최대 주문 가능 수량은 ${product.quantity}개 입니다.`);
      setShowToast(true);
    }
  };

  const handleColorChange = (e) => setSelectedColor(e.target.value);

  const handleAddToCart = async () => {
    const token = localStorage.getItem('token');
    if (!token || !userId) {
      alert('로그인이 필요합니다.');
      navigate('/login');
      return;
    }
  
    if (!selectedColor) {
      alert('색상을 선택해주세요.');
      return;
    }

    try {
      await addToCart({
        product_id: product.product_id,
        quantity: quantity,
        selected_color: selectedColor
      });
      
      setToastMessage('장바구니에 상품이 추가되었습니다.');
      setShowToast(true);
    } catch (error) {
      console.error('장바구니 추가 실패:', error);
      setToastMessage('장바구니 추가에 실패했습니다.');
      setShowToast(true);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!product) return <div>상품을 찾을 수 없습니다.</div>;

  return (
    <div className="purchase-page">
      <div className="image-section">
        <table className="image-table">
          <tbody>
            <tr>
              <td>
                <img src={product.image} alt={product.name} />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
  
      <div className="details-section">
        <table className="details-table">
          <tbody>
            <tr>
              <td>상품명</td>
              <td>{product.name}</td>
            </tr>
            {product.description && (
              <tr>
                <td>상품 설명</td>
                <td>{product.description}</td>
              </tr>
            )}
            <tr>
              <td>판매가</td>
              <td className="price">KRW {product.price.toLocaleString()}</td>
            </tr>
            <tr>
              <td>재고</td>
              <td>{product.quantity}개</td>
            </tr>
          </tbody>
        </table>
  
        <div className="dropdowns">
          <div>
            <label>Color</label>
            <select onChange={handleColorChange} value={selectedColor}>
              <option value="">옵션을 선택해 주세요</option>
              {product.colors && product.colors.map((color, index) => (
                <option key={index} value={color}>{color}</option>
              ))}
            </select>
          </div>
        </div>
  
        <div className="quantity-section">
          <label>Quantity</label>
          <input 
            type="number" 
            value={quantity} 
            onChange={handleQuantityChange} 
            min="1"
            max={product.quantity}
          />
        </div>
  
        <div className="total-price">
          Total Price: KRW {(product.price * quantity).toLocaleString()}
        </div>
  
        <div className="action-buttons">
          <button 
            className="add-to-cart" 
            onClick={handleAddToCart}
            disabled={product.quantity === 0}
          >
            {product.quantity === 0 ? 'SOLD OUT' : 'ADD TO CART'}
          </button>
        </div>
      </div>
  
      {showToast && (
        <div className="toast">
          <p>{toastMessage}</p>
          <div className="toast-buttons">
            <button onClick={() => setShowToast(false)}>쇼핑 계속하기</button>
            <button onClick={() => navigate('/cart')}>장바구니로 이동하기</button>
          </div>
        </div>
      )}
    </div>
  );
};
export default PurchasePage;