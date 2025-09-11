// PaymentCancel.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

const PaymentCancel = () => {
 const navigate = useNavigate();

 return (
   <div style={{ textAlign: 'center', padding: '50px' }}>
     <h2>결제가 취소되었습니다</h2>
     <p>결제 진행이 취소되었습니다. 다시 시도하시겠습니까?</p>
     <div style={{ marginTop: '20px' }}>
       <button 
         onClick={() => navigate(-1)}
         style={{ 
           marginRight: '10px',
           padding: '10px 20px',
           border: 'none',
           borderRadius: '5px',
           background: '#4a4a4a',
           color: 'white',
           cursor: 'pointer'
         }}
       >
         이전 페이지로
       </button>
       <button 
         onClick={() => navigate('/')}
         style={{ 
           padding: '10px 20px',
           border: 'none',
           borderRadius: '5px',
           background: '#000',
           color: 'white',
           cursor: 'pointer'
         }}
       >
         홈으로 돌아가기
       </button>
     </div>
   </div>
 );
};

export default PaymentCancel;

