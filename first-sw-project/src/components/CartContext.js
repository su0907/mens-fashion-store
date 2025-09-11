import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children, userId }) => {
  const [cartItems, setCartItems] = useState([]);
  const [shippingInfo, setShippingInfo] = useState({ name: '', address: '', phone: '' });
  const [paymentMethod, setPaymentMethod] = useState('카카오페이');

  useEffect(() => {
    if (userId) {
      fetchCartData(userId);
    } else {
      setCartItems([]); // userId가 없으면 장바구니 비우기
    }
  }, [userId]); // userId가 변경될 때마다 장바구니 데이터 새로 불러오기

  const fetchCartData = async (userId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
  
      const response = await fetch(`http://localhost:5001/api/cart/${userId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
  
      if (response.ok) {
        const data = await response.json();
        console.log('받은 데이터:', data); // 디버깅용
        
        const cartItems = data.cartItems || [];
        
        const formattedData = await Promise.all(
          cartItems.map(async (item) => {
            const productResponse = await fetch(`http://localhost:5001/api/products/${item.product_id}`);
            const productData = await productResponse.json();
            return {
              ...item,
              product_quantity: productData.quantity
            };
          })
        );
        setCartItems(formattedData);
      }
    } catch (error) {
      console.error('장바구니 데이터를 가져오는 데 오류가 발생했습니다.', error);
    }
  };

  const addToCart = async (item) => {
    try {
      const token = localStorage.getItem('token');
      
      // 현재 장바구니에서 같은 상품이 있는지 확인
      const existingItem = cartItems.find(
        cartItem => 
          cartItem.product_id === item.product_id && 
          cartItem.selected_color === item.selected_color
      );
  
      if (existingItem) {
        // 이미 있는 상품이면 수량만 증가
        const response = await fetch(`http://localhost:5001/api/cart/${existingItem.cart_id}`, {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ 
            quantity: existingItem.quantity + (item.quantity || 1)
          }),
        });
  
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || '수량 업데이트 실패');
        }
      } else {
        // 새로운 상품이면 새로 추가
        const response = await fetch(`http://localhost:5001/api/cart`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userId,
            productId: item.product_id,
            quantity: item.quantity || 1,
            color: item.selected_color
          }),
        });
  
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || '장바구니 추가 실패');
        }
      }
  
      // 장바구니 데이터 새로 불러오기
      await fetchCartData(userId);
    } catch (error) {
      console.error('장바구니 추가 중 오류:', error);
      throw error;
    }
  };

  const removeSelectedItems = async (selectedIds) => {
    try {
      const token = localStorage.getItem('token');
      
      await Promise.all(selectedIds.map(async (cartId) => {
        const response = await fetch(`http://localhost:5001/api/cart/${cartId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error(`Failed to delete item ${cartId}`);
        }
      }));

      setCartItems((prevItems) => prevItems.filter(item => !selectedIds.includes(item.cart_id)));
    } catch (error) {
      console.error('아이템 삭제 중 오류:', error);
    }
  };

  const increaseQuantity = async (cartId) => {
    try {
      const item = cartItems.find(item => item.cart_id === cartId);
      const token = localStorage.getItem('token');
      
      const response = await fetch(`http://localhost:5001/api/cart/${cartId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ quantity: item.quantity + 1 }),
      });

      if (!response.ok) {
        throw new Error('수량 업데이트 실패');
      }

      setCartItems(prevItems =>
        prevItems.map(item =>
          item.cart_id === cartId ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } catch (error) {
      console.error('수량 증가 중 오류:', error);
    }
  };

  const decreaseQuantity = async (cartId) => {
    try {
      const item = cartItems.find(item => item.cart_id === cartId);
      if (item.quantity <= 1) return;

      const token = localStorage.getItem('token');
      
      const response = await fetch(`http://localhost:5001/api/cart/${cartId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ quantity: item.quantity - 1 }),
      });

      if (!response.ok) {
        throw new Error('수량 업데이트 실패');
      }

      setCartItems(prevItems =>
        prevItems.map(item =>
          item.cart_id === cartId && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
      );
    } catch (error) {
      console.error('수량 감소 중 오류:', error);
    }
  };

  const updateShippingInfo = (info) => {
    setShippingInfo(info);
  };

  const updatePaymentMethod = (method) => {
    setPaymentMethod(method);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        shippingInfo,
        paymentMethod,
        addToCart,
        removeSelectedItems,
        increaseQuantity,
        decreaseQuantity,
        updateShippingInfo,
        updatePaymentMethod,
        userId,
        fetchCartData,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export default CartContext;