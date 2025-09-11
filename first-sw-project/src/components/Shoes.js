// Shoes.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/Shoes.css'; // CSS 파일을 불러옵니다.
import shoes1Image from '../images/Shoes1.jpg';
import shoes2Image from '../images/Shoes2.jpg';
import shoes3Image from '../images/Shoes3.jpg';
import shoes4Image from '../images/Shoes4.jpg';
import shoes5Image from '../images/Shoes5.jpg';
import shoes6Image from '../images/Shoes6.jpg';

const Shoes = () => {
    const navigate = useNavigate();

    // 의류 사진 및 정보의 배열
    const clothingItems = [
        { id: 34, src: shoes1Image, alt: 'shoes1', name: 'basic oxford shoes', colors: ['#000000'], price: 'KRW 65,000' },
        { id: 35, src: shoes2Image, alt: 'shoes2', name: 'well send boots', colors: ['#F8F4E3'], price: 'KRW 67,000' },
        { id: 36, src: shoes3Image, alt: 'shoes3', name: 'daily derby shoes', colors: ['#000000'], price: 'KRW 62,000' },
        { id: 37, src: shoes4Image, alt: 'shoes4', name: 'lmel shoes', colors: ['#000000'], price: 'KRW 129,000' },
        { id: 38, src: shoes5Image, alt: 'shoes5', name: 'minimal chic shoes', colors: ['#F5F5F5'], price: 'KRW 109,000' },
        { id: 39, src: shoes6Image, alt: 'shoes6', name: 'minimal basic high boots', colors: ['#000000'], price: 'KRW 69,000' },
    ];

    const handleItemClick = (id) => {
        navigate(`/purchase/${id}`);
    };

    return (
        <div className="new-section">
            <h2 className="new-title">Shoes</h2>
            <div className="clothing-container">
                {clothingItems.map(item => (
                    <div
                        key={item.id}
                        className="clothing-item"
                        onClick={() => handleItemClick(item.id)}
                        style={{ cursor: 'pointer' }}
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

export default Shoes;