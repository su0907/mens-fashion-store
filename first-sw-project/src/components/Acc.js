// Acc.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/Acc.css'; // CSS 파일을 불러옵니다.
import Acc1Image from '../images/Acc1.jpg';
import Acc2Image from '../images/Acc2.jpg';
import Acc3Image from '../images/Acc3.jpg';
import Acc4Image from '../images/Acc4.jpg';
import Acc5Image from '../images/Acc5.webp';
import Acc6Image from '../images/Acc6.jpg';

const Acc = () => {
    const navigate = useNavigate();

    // 의류 사진 및 정보의 배열
    const clothingItems = [
        { id: 28, src: Acc1Image, alt: 'acc1', name: 'cross ring', colors: ['#A6A8AB'], price: 'KRW 15,000' },
        { id: 29, src: Acc2Image, alt: 'acc2', name: 'well ring', colors: ['#A6A8AB'], price: 'KRW 19,000' },
        { id: 30, src: Acc3Image, alt: 'acc3', name: 'simple tie', colors: ['#000000'], price: 'KRW 17,000' },
        { id: 31, src: Acc4Image, alt: 'acc4', name: 'simple necklace', colors: ['#A6A8AB'], price: 'KRW 15,000' },
        { id: 32, src: Acc5Image, alt: 'acc5', name: 'bold ring', colors: ['#A6A8AB'], price: 'KRW 16,000' },
        { id: 33, src: Acc6Image, alt: 'acc6', name: 'square slim leather belt', colors: ['#000000', '#8B4513'], price: 'KRW 27,000' },
    ];

    const handleItemClick = (id) => {
        navigate(`/purchase/${id}`);
    };

    return (
        <div className="new-section">
            <h2 className="new-title">Acc</h2>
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

export default Acc;