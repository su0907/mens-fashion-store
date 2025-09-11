import React from 'react';
import { useNavigate } from 'react-router-dom'; // useNavigate 훅을 불러옵니다.
import '../css/Best.css'; // CSS 파일을 불러옵니다.
import best1Image from '../images/best1.jpg';
import best2Image from '../images/outer2.jpg';
import best3Image from '../images/best3.jpg';
import best4Image from '../images/best4.jpg';
import best5Image from '../images/best5.jpg';
import best6Image from '../images/best6.jpg';
import best7Image from '../images/best7.jpg';
import best8Image from '../images/best8.jpg';
import best9Image from '../images/best9.jpg';

const Best = () => {
    const navigate = useNavigate(); // useNavigate 훅 초기화

    // 의류 사진 및 정보의 배열
    const clothingItems = [
        {
            id: 7,
            src: best1Image,
            alt: 'best1',
            name: 'cash golji knit',
            colors: ['#000000'], // 블랙, 베이지
            price: 'KRW 34,000',
        },
        {
            id: 8,
            src: best2Image,
            alt: 'best2',
            name: 'lapel two button jacket',
            colors: ['#8b9199'], // 블랙
            price: 'KRW 124,000',
        },
        {
            id: 9,
            src: best3Image,
            alt: 'best3',
            name: 'lcross line wide denim pants',
            colors: ['#b7cced'], // 블랙
            price: 'KRW 49,000',
        },
        {
            id: 10,
            src: best4Image,
            alt: 'best4',
            name: 'werstone denim shirts',
            colors: ['#3772cc'], // 블루
            price: 'KRW 62,000',
        },
        {
            id: 11,
            src: best5Image,
            alt: 'best5',
            name: 'padding blueson',
            colors: ['#000000'], // 블루
            price: 'KRW 59,000',
        },
        {
            id: 12,
            src: best6Image,
            alt: 'best6',
            name: 'robe wool long coat',
            colors: ['#000000'], // 블루
            price: 'KRW 132,000',
        },
        {
            id: 13,
            src: best7Image,
            alt: 'best7',
            name: 'duffle long coat',
            colors: ['#000000'], // 블루
            price: 'KRW 129,000',
        },
        {
            id: 14,
            src: best8Image,
            alt: 'best8',
            name: 'deep blue dat denim pants',
            colors: ['#00008B'], // 블루
            price: 'KRW 54,000',
        },
        {
            id: 15,
            src: best9Image,
            alt: 'best9',
            name: 'ros cross bag',
            colors: ['#654321'], // 브라운
            price: 'KRW 29,000',
        },
    ];

    // 상품 클릭 시 해당 상품의 구매 페이지로 이동
    const handleItemClick = (id) => {
        navigate(`/purchase/${id}`);
    };

    return (
        <div className="best-section">
            <h2 className="best-title">Best</h2> {/* 상단 Best 문구 */}
            <div className="clothing-container">
                {clothingItems.map(item => (
                    <div 
                        key={item.id} 
                        className="clothing-item" 
                        onClick={() => handleItemClick(item.id)} // 클릭 시 handleItemClick 호출
                        style={{ cursor: 'pointer' }} // 클릭 가능하도록 커서 스타일 추가
                    >
                        <img src={item.src} alt={item.alt} />
                        <div className="clothing-info">
                            <p className="clothing-name">{item.name}</p>
                            <div className="color-options">
                                {item.colors.map((color, index) => (
                                    <div
                                        key={index}
                                        className="color-box"
                                        style={{ backgroundColor: color }}
                                    />
                                ))}
                            </div>
                            <p className="clothing-price">{item.price}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Best;