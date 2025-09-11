// Bottoms.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/Bottoms.css';
import Bottom1Image from '../images/Bottom1.jpg';
import Bottom2Image from '../images/Bottom2.jpg';
import Bottom3Image from '../images/Bottom3.jpg';
import Bottom4Image from '../images/Bottom4.jpg';
import Bottom5Image from '../images/Bottom5.jpg';
import Bottom6Image from '../images/Bottom6.jpg';

const Bottoms = () => {
    const navigate = useNavigate();

    // 의류 사진 및 정보의 배열
    const clothingItems = [
        { id: 2, src: Bottom1Image, alt: 'bottom1', name: 'saint denim pants', colors: ['#1c3863'], price: 'KRW 54,000' },
        { id: 24, src: Bottom2Image, alt: 'bottom2', name: 'middle blue cat denim pants', colors: ['#20395e'], price: 'KRW 59,000' },
        { id: 5, src: Bottom3Image, alt: 'bottom3', name: 'cotton wide pants', colors: ['#FAF3E0'], price: 'KRW 49,000' },
        { id: 25, src: Bottom4Image, alt: 'bottom4', name: 'two tuck wide slacks', colors: ['#7B5B29'], price: 'KRW 45,000' },
        { id: 26, src: Bottom5Image, alt: 'bottom5', name: 'three pin tuck wide pants', colors: ['#FBF8EF'], price: 'KRW 46,000' },
        { id: 27, src: Bottom6Image, alt: 'bottom6', name: 'long wide cotton pants', colors: ['#F8F4E3'], price: 'KRW 45,000' },
    ];

    const handleItemClick = (id) => {
        navigate(`/purchase/${id}`);
    };

    return (
        <div className="new-section">
            <h2 className="new-title">Bottoms</h2>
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

export default Bottoms;