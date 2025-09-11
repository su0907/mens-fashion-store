import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
//import { useCart } from './CartContext';  // CartContext import
import styles from '../css/Login.module.css';

const Login = ({ setIsLoggedIn }) => {  // setCart prop 제거
  const [ID, setId] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  //const { addToCart } = useCart();  // useCart hook 사용

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        const response = await fetch('http://localhost:5001/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ ID, password }),
        });

        const data = await response.json();

        if (response.ok) {
            // 토큰에서 userId 추출
            const tokenPayload = JSON.parse(atob(data.token.split('.')[1]));
            const userId = tokenPayload.id;
            
            if (!userId) {
                console.error('userId가 없습니다. Payload:', tokenPayload);
                setMessage('로그인 처리 중 문제가 발생했습니다.');
                return;
            }

            // 로그인 상태 업데이트
            setIsLoggedIn({ token: data.token, id: userId });
            
            // 토큰 저장
            localStorage.setItem('token', data.token);
            
            navigate('/');  // 홈 화면으로 이동
        } else {
            setMessage(data.message);
        }
    } catch (error) {
        console.error('Error:', error);
        setMessage('로그인 중 오류가 발생했습니다.');
    }
  };

  return (
    <div className={styles['login-container']}>
      <h2>LOGIN</h2>
      <form onSubmit={handleSubmit}>
        <div className={styles['form-row']}>
          <label>아이디</label>
          <input 
            type="text" 
            value={ID} 
            onChange={(e) => setId(e.target.value)} 
            required 
          />
          <span className={styles['no-text']}>&nbsp;</span>
        </div>
        <div className={styles['form-row']}>
          <label>비밀번호</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
          <span className={styles['no-text']}>&nbsp;</span>
        </div>
        <button type="submit" className={styles['signup-submit-button']}>로그인</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default Login;