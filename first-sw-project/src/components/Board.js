import React from 'react';
import styles from '../css/Board.module.css';

const Board = () => {
    const notices = [
        { id: 1, title: '공지 2024 겨울 휴가 배송일정 안내', author: 'Market', date: '2024-12-04', views: 76 },
        { id: 2, title: '공지 전화상담 중단안내', author: 'Market', date: '2024-11-06', views: 568 },
        { id: 3, title: '공지 카카오톡 상담안내', author: 'Market', date: '2024-10-16', views: 488 },
        { id: 4, title: '공지 교환 및 반품 안내', author: 'Market', date: '2024-10-02', views: 6033 },
        { id: 5, title: '리뷰 이벤트 (베스트 리뷰어)', author: 'Market', date: '2024-09-25', views: 116 },
        { id: 6, title: '구매제한 및 불이익 안내', author: 'Market', date: '2024-09-11', views: 285 },
        { id: 7, title: '휴대폰 결제 이용시 환불규정', author: 'Market', date: '2024-09-04', views: 813 },
        { id: 8, title: '상품준비 및 배송안내', author: 'Market', date: '2024-08-28', views: 2391 },
    ];

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>NOTICE</h1>
            <p className={styles.subtitle}>공지사항입니다.</p>
            
            <div className={styles.tableContainer}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>제목</th>
                            <th>작성자</th>
                            <th>작성일</th>
                            <th>조회</th>
                        </tr>
                    </thead>
                    <tbody>
                        {notices.map(notice => (
                            <tr key={notice.id} className={styles.tableRow}>
                                <td className={styles.titleCell}>{notice.title}</td>
                                <td>{notice.author}</td>
                                <td>{notice.date}</td>
                                <td>{notice.views}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className={styles.pagination}>
                <button className={styles.pageButton}>&lt;</button>
                <button className={`${styles.pageButton} ${styles.active}`}>1</button>
                <button className={styles.pageButton}>&gt;</button>
            </div>
        </div>
    );
};

export default Board;