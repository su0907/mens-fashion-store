import React, { useState, useEffect, useCallback } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Navbar from './components/Navbar';
import Home from './components/Home'; 
import Signup from './components/Signup';
import Login from './components/Login';
import New from './components/New';
import Best from './components/Best';
import Outer from './components/Outer';
import Tops from './components/Tops';
import Bottoms from './components/Bottoms';
import Acc from './components/Acc';
import Shoes from './components/Shoes';
import MyPage from './components/Mypage';
import Board from './components/Board';
import Cart from './components/Cart';
import PurchasePage from './components/PurchasePage';
import CheckoutPage from './components/CheckoutPage';
import { CartProvider } from './components/CartContext';
import PaymentSuccess from './components/PaymentSuccess';
import PaymentCancel from './components/PaymentCancel';
import PaymentFail from './components/PaymentFail';
import './App.css';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userId, setUserId] = useState(null);
    const navigate = useNavigate();

    const handleLogout = useCallback(() => {
        localStorage.removeItem('token');
        setIsLoggedIn(false);
        setUserId(null);
        navigate('/');
    }, [navigate]);

    const verifyToken = useCallback(async (token) => {
        try {
            const response = await fetch('http://localhost:5001/api/verify-token', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (response.ok) {
                const data = await response.json();
                setUserId(data.userId);
                setIsLoggedIn(true);
                return true;
            } else {
                handleLogout();
                return false;
            }
        } catch (error) {
            console.error('토큰 검증 실패:', error);
            handleLogout();
            return false;
        }
    }, [handleLogout]);

    useEffect(() => {
        const checkLoginStatus = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                await verifyToken(token);
            }
        };
        checkLoginStatus();
    }, [verifyToken]);

    const handleLogin = async (user) => {
        localStorage.setItem('token', user.token);
        setIsLoggedIn(true);
        setUserId(user.userId);
        navigate('/');
    };

    const renderProtectedRoute = (Component) => {
        return isLoggedIn ? <Component /> : <Login setIsLoggedIn={handleLogin} />;
    };

    return (
        <div className="App">
            <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />
            <CartProvider userId={userId}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/join" element={<Signup />} />
                    <Route path="/login" element={<Login setIsLoggedIn={handleLogin} />} />
                    <Route path="/new" element={<New />} />
                    <Route path="/best" element={<Best />} />
                    <Route path="/outer" element={<Outer />} />
                    <Route path="/tops" element={<Tops />} />
                    <Route path="/bottoms" element={<Bottoms />} />
                    <Route path="/acc" element={<Acc />} />
                    <Route path="/shoes" element={<Shoes />} />
                    <Route path="/mypage" element={renderProtectedRoute(MyPage)} />
                    <Route path="/board" element={<Board />} />
                    <Route path="/cart" element={renderProtectedRoute(Cart)} />
                    <Route 
                        path="/purchase/:productId" 
                        element={<PurchasePage userId={userId} isLoggedIn={isLoggedIn} />} 
                    />
                    <Route 
                        path="/checkout" 
                        element={renderProtectedRoute(CheckoutPage)}
                    />
                    <Route path="/payment/success" element={<PaymentSuccess />} />
                    <Route path="/payment/cancel" element={<PaymentCancel />} />
                    <Route path="/payment/fail" element={<PaymentFail />} />

                </Routes>
            </CartProvider>
        </div>
    );
}

export default App;