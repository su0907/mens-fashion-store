import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../css/Signup.module.css';

const Signup = () => {
  const [ID, setId] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [phonePrefix, setPhonePrefix] = useState('010');
  const [phoneMiddle, setPhoneMiddle] = useState('');
  const [phoneLast, setPhoneLast] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isIdAvailable, setIsIdAvailable] = useState(null);
  const [hasCheckedId, setHasCheckedId] = useState(false);

  const navigate = useNavigate();

  // ID 유효성 검사
  const validateId = (id) => {
    const idRegex = /^[a-z0-9]{4,16}$/;
    return idRegex.test(id);
  };

  // 비밀번호 유효성 검사
  const validatePassword = (pwd) => {
    // 영문 대문자, 소문자, 숫자, 특수문자 각각의 포함 여부를 확인
    const hasUpperCase = /[A-Z]/.test(pwd);
    const hasLowerCase = /[a-z]/.test(pwd);
    const hasNumber = /[0-9]/.test(pwd);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(pwd);
    
    // 길이 확인
    const hasValidLength = pwd.length >= 10 && pwd.length <= 16;
    
    // 2가지 이상의 조합 확인
    const combinationCount = [hasUpperCase, hasLowerCase, hasNumber, hasSpecialChar]
      .filter(Boolean).length;
    
    return hasValidLength && combinationCount >= 2;
  };

  // 이메일 유효성 검사
  const validateEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return emailRegex.test(email);
  };

  // 휴대폰 번호 유효성 검사
  const validatePhone = (middle, last) => {
    const middleRegex = /^\d{4}$/;
    const lastRegex = /^\d{4}$/;
    return middleRegex.test(middle) && lastRegex.test(last);
  };

  const checkIdAvailability = async () => {
    if (!validateId(ID)) {
      alert('아이디는 영소문자와 숫자로만 구성된 4~16자여야 합니다.');
      return;
    }

    try {
      const response = await fetch('http://localhost:5001/api/signup/check-id', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ID }),
      });

      const data = await response.json();

      if (response.ok) {
        setIsIdAvailable(true);
        setHasCheckedId(true);
        alert('사용 가능한 아이디입니다.');
      } else {
        setIsIdAvailable(false);
        setHasCheckedId(true);
        alert(data.message || '아이디 중복 확인 중 오류가 발생했습니다.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('아이디 중복 확인 중 네트워크 오류가 발생했습니다.');
    }
  };

  // ID가 변경되면 중복확인 상태 초기화
  const handleIdChange = (e) => {
    setId(e.target.value);
    setHasCheckedId(false);
    setIsIdAvailable(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 모든 유효성 검사 실행
    if (!hasCheckedId || !isIdAvailable) {
      alert('아이디 중복 확인이 필요합니다.');
      return;
    }

    if (!validateId(ID)) {
      alert('아이디는 영소문자와 숫자로만 구성된 4~16자여야 합니다.');
      return;
    }

    if (!validatePassword(password)) {
      alert('비밀번호는 영문 대소문자/숫자/특수문자 중 2가지 이상 조합, 10자~16자여야 합니다.');
      return;
    }

    if (password !== confirmPassword) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }

    if (!validatePhone(phoneMiddle, phoneLast)) {
      alert('휴대폰 번호를 올바르게 입력해주세요. (중간 4자리, 마지막 4자리)');
      return;
    }

    if (!validateEmail(email)) {
      alert('올바른 이메일 형식이 아닙니다.');
      return;
    }

    const phoneNumber = `${phonePrefix}-${phoneMiddle}-${phoneLast}`;

    try {
      const response = await fetch('http://localhost:5001/api/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          ID, 
          password, 
          name, 
          phoneNumber, 
          email 
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert('회원가입이 완료되었습니다. 로그인해주세요.');
        navigate('/login');
      } else {
        setMessage(data.message || '회원가입 중 오류가 발생했습니다.');
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('회원가입 중 네트워크 오류가 발생했습니다.');
    }
  };

  return (
    <div className={styles['signup-container']}>
      <h2>JOIN US</h2>
      <form onSubmit={handleSubmit}>
        <div className={styles['form-row']}>
          <label>아이디</label>
          <input 
            type="text" 
            value={ID}
            onChange={handleIdChange}
            required 
          />
          <button 
            className={styles['id-check-button']} 
            type="button" 
            onClick={checkIdAvailability}
          >
            중복 확인
          </button>
          <span>(영소문자/숫자,4~16자)</span>
        </div>
        <div className={styles['form-row']}>
          <label>비밀번호</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
          <span>(영문 대소문자/숫자/특수문자 중<br />
             2가지 이상 조합, 10자~16자)</span>
        </div>
        <div className={styles['form-row']}>
          <label>비밀번호 확인</label>
          <input 
            type="password" 
            value={confirmPassword} 
            onChange={(e) => setConfirmPassword(e.target.value)} 
            required 
          />
          <span className={styles['no-text']}>&nbsp;</span>
        </div>
        <div className={styles['form-row']}>
          <label>이름</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
          />
          <span className={styles['no-text']}>&nbsp;</span>
        </div>
        <div className={styles['form-row']}>
          <label>휴대전화</label>
          <div className={styles['phone-inputs']}>
            <select 
              value={phonePrefix} 
              onChange={(e) => setPhonePrefix(e.target.value)}
            >
              <option value="010">010</option>
              <option value="011">011</option>
              <option value="016">016</option>
            </select>
            <input 
              type="text" 
              placeholder="중간자리" 
              value={phoneMiddle}
              onChange={(e) => setPhoneMiddle(e.target.value)}
              maxLength={4}
              required
            />
            <input 
              type="text" 
              placeholder="뒷자리" 
              value={phoneLast}
              onChange={(e) => setPhoneLast(e.target.value)}
              maxLength={4}
              required
            />
          </div>
          <span className={styles['no-text']}>&nbsp;</span>
        </div>
        <div className={styles['form-row']}>
          <label>이메일</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
          <span className={styles['no-text']}>&nbsp;</span>
        </div>
        <button className={styles['signup-submit-button']} type="submit">
          회원가입
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default Signup;