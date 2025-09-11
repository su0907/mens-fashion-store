import React from 'react';
import { useNavigate } from 'react-router-dom'; // useNavigate 훅을 불러옵니다.
import '../css/Outer.css'; // CSS 파일을 불러옵니다.
import outer1Image from '../images/outer1.jpg';
import outer2Image from '../images/outer2.jpg';
import outer3Image from '../images/outer3.jpg';
import outer4Image from '../images/outer4.jpg';
import outer5Image from '../images/outer5.jpg';
import outer6Image from '../images/outer6.jpg';

const Outer = () => {
    const navigate = useNavigate(); // useNavigate 훅 초기화

    // 의류 사진 및 정보의 배열
    const clothingItems = [
        {
            id: 16,
            src: outer1Image,
            alt: 'outer1',
            name: 'enter lapel suede jacket',
            colors: ['#A0522D'],
            price: 'KRW 86,000',
        },
        {
            id: 8,
            src: outer2Image,
            alt: 'outer2',
            name: 'lapel two button jacket',
            colors: ['#8b9199'],
            price: 'KRW 124,000',
        },
        {
            id: 17,
            src: outer3Image,
            alt: 'outer3',
            name: 'chic leather jacket',
            colors: ['#000000'],
            price: 'KRW 89,000',
        },
        {
            id: 18,
            src: outer4Image,
            alt: 'outer4',
            name: 'brim check blazer',
            colors: ['#000000'],
            price: 'KRW 99,000',
        },
        {
            id: 19,
            src: outer5Image,
            alt: 'outer5',
            name: 'pocket wool knit zip up',
            colors: ['#8b9199'],
            price: 'KRW 65,000',
        },
        {
            id: 20,
            src: outer6Image,
            alt: 'outer6',
            name: 'seasen cardigan',
            colors: ['#8b9199'],
            price: 'KRW 56,000',
        },
    ];

    // 상품 클릭 시 해당 상품의 구매 페이지로 이동
    const handleItemClick = (id) => {
        navigate(`/purchase/${id}`);
    };

    return (
        <div className="new-section">
            <h2 className="new-title">Outer</h2> {/* 상단 Outer 문구 */}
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

export default Outer;