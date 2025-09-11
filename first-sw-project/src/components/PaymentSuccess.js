import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const PaymentSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  useEffect(() => {
    // URL에서 pg_token 추출
    const searchParams = new URLSearchParams(location.search);
    const pgToken = searchParams.get('pg_token');
    
    if (pgToken) {
      // 여기서 서버에 결제 승인 요청을 보낼 수 있습니다
      console.log('Payment succeeded with token:', pgToken);
      // 결제 완료 후 처리 (예: 주문 확인 페이지로 이동)
    }
  }, [location]);

  return (
    <div>
      <h2>결제가 완료되었습니다!</h2>
      <button onClick={() => navigate('/')}>홈으로 돌아가기</button>
    </div>
  );
};

export default PaymentSuccess;