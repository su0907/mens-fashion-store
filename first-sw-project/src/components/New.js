// New.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/New.css'; // CSS 파일을 불러옵니다.
import new1Image from '../images/Top1.jpg';
import new2Image from '../images/Bottom1.jpg';
import new3Image from '../images/Top2.jpg';
import new4Image from '../images/new4.jpg';
import new5Image from '../images/Bottom3.jpg';
import new6Image from '../images/Top4.jpg';

const New = () => {
    const navigate = useNavigate();

    // 의류 사진 및 정보의 배열
    const clothingItems = [
        { id: 1, src: new1Image, alt: 'new1', name: 'saint denim shirts', colors: ['#1c3863'], price: 'KRW 69,000' },
        { id: 2, src: new2Image, alt: 'new2', name: 'saint denim pants', colors: ['#1c3863'], price: 'KRW 54,000' },
        { id: 3, src: new3Image, alt: 'new3', name: 'londen stripe shirts', colors: ['#99CCFF'], price: 'KRW 53,000' },
        { id: 4, src: new4Image, alt: 'new4', name: 'open collar knit', colors: ['#c2b9a3'], price: 'KRW 39,000' },
        { id: 5, src: new5Image, alt: 'new5', name: 'cotton wide pants', colors: ['#FAF3E0'], price: 'KRW 49,000' },
        { id: 6, src: new6Image, alt: 'new6', name: 'angora cable knit', colors: ['#8490a3'], price: 'KRW 54,000' },
    ];

    const handleItemClick = (id) => {
        navigate(`/purchase/${id}`);
    };

    return (
        <div className="new-section">
            <h2 className="new-title">NEW</h2>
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

export default New;