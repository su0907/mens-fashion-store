import React, { useEffect, useState } from 'react';
import styles from '../css/Mypage.module.css';

const MyPage = () => {
   const [userData, setUserData] = useState({
       name: '',
       grade: '일반회원',
       points: 0,
       coupons: 0
   });

   useEffect(() => {
       // 사용자 데이터 가져오기
       const fetchUserData = async () => {
           try {
               const token = localStorage.getItem('token');
               const response = await fetch('http://localhost:5001/api/user', {
                   headers: {
                       'Authorization': `Bearer ${token}`
                   }
               });
               const data = await response.json();
               setUserData(data);
           } catch (error) {
               console.error('사용자 데이터 로딩 실패:', error);
           }
       };

       fetchUserData();
   }, []);

   const orderStatus = {
       입금전: 0,
       배송준비중: 0,
       배송중: 0,
       배송완료: 0,
   };

   const orderDetails = {
       취소: 0,
       교환: 0,
       반품: 0
   };

   return (
       <div className={styles.container}>
           <h1 className={styles.title}>MY PAGE</h1>

           <div className={styles.userInfoSection}>
               <div className={styles.userGrade}>
                   <span className={styles.userName}>{userData.name}</span>의 구매등급은
                   <span className={styles.grade}> [{userData.grade}]</span>입니다.
               </div>
               <div className={styles.pointInfo}>
                   KRW 10,000 이상 구매시 1%를 추가적립 받으실 수 있습니다.
               </div>
               <div className={styles.statusRow}>
                   <div>적립금: {userData.points}원</div>
                   <div>쿠폰: {userData.coupons}개</div>
               </div>
           </div>

           <div className={styles.orderStatusSection}>
               <h3 className={styles.sectionTitle}>나의 주문처리 현황</h3>
               <div className={styles.orderStatusGrid}>
                   {Object.entries(orderStatus).map(([status, count]) => (
                       <div key={status} className={styles.statusItem}>
                           <div className={styles.statusLabel}>{status}</div>
                           <div className={styles.statusCount}>{count}</div>
                       </div>
                   ))}
               </div>
               <div className={styles.orderDetailsGrid}>
                   {Object.entries(orderDetails).map(([type, count]) => (
                       <div key={type} className={styles.detailItem}>
                           • {type}: {count}
                       </div>
                   ))}
               </div>
           </div>

           <div className={styles.shortcutGrid}>
               <ShortcutButton text="주문조회" icon="📋" />
               <ShortcutButton text="회원정보" icon="👤" />
               <ShortcutButton text="관심상품" text2="(0)" icon="❤️" />
               <ShortcutButton text="적립금" icon="💰" />
               <ShortcutButton text="쿠폰(0)" icon="🎫" />               
           </div>
       </div>
   );
};

const ShortcutButton = ({ text, text2, icon }) => (
   <div className={styles.shortcutButton}>
       <span className={styles.buttonIcon}>{icon}</span>
       <span className={styles.buttonText}>{text}</span>
       {text2 && <span className={styles.buttonSubtext}>{text2}</span>}
   </div>
);

export default MyPage;