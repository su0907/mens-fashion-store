import React from 'react';
import Banner from './Banner';  // 배너 포함
import New from './New';
import Best from './Best';

const Home = () => {
    return (
        <div>
            <Banner />
            <New />
            <Best />
        </div>
    );
};

export default Home;