// 메인 배너 컴포넌트 components/Banner.js
import React from 'react';
import '../css/Banner.css';
import exampleImage from '../images/example.jpg';

const Banner = () => {
    return (
        <div className = "banner">
            <img src = {exampleImage} alt = "Main banner" />
            <div className = "banner-text">
                
            </div>
        </div>    
    );
};

export default Banner;