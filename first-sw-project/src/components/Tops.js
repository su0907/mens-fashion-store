// Tops.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/Tops.css';
import top1Image from '../images/Top1.jpg';
import top2Image from '../images/Top2.jpg';
import top3Image from '../images/Top3.jpg';
import top4Image from '../images/Top4.jpg';
import top5Image from '../images/Top5.jpg';
import top6Image from '../images/Top6.jpg';

const Tops = () => {
    const navigate = useNavigate();

    // 의류 사진 및 정보의 배열
    const clothingItems = [
        { id: 1, src: top1Image, alt: 'top1', name: 'saint denim shirts', colors: ['#1c3863'], price: 'KRW 69,000' },
        { id: 3, src: top2Image, alt: 'top2', name: 'londen stripe shirts', colors: ['#99CCFF'], price: 'KRW 53,000' },
        { id: 21, src: top3Image, alt: 'top3', name: 'hooka stripe knit', colors: ['#c2b9a3'], price: 'KRW 54,000' },
        { id: 6, src: top4Image, alt: 'top4', name: 'angora cable knit', colors: ['#8490a3'], price: 'KRW 54,000' },
        { id: 22, src: top5Image, alt: 'top5', name: 'sporty sweatshirts', colors: ['#000000'], price: 'KRW 29,000' },
        { id: 23, src: top6Image, alt: 'top6', name: 'half zip up knit', colors: ['#4B4B4B'], price: 'KRW 45,000' },
    ];

    const handleItemClick = (id) => {
        navigate(`/purchase/${id}`);
    };

    return (
        <div className="new-section">
            <h2 className="new-title">Tops</h2>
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

export default Tops;