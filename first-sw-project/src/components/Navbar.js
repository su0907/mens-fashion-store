import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../css/Navbar.css';

const Navbar = ({ isLoggedIn, onLogout }) => {
    const location = useLocation(); // 현재 경로 가져오기

    return (
        <nav className="navbar">
            <div className="logo">
                <Link to="/">
                    <h1>Market</h1>
                </Link>
            </div>
            <ul className="nav-links">
                <Link to="/new" className={location.pathname === '/new' ? 'active' : ''}>New</Link>
                <Link to="/best" className={location.pathname === '/best' ? 'active' : ''}>Best</Link>
                <Link to="/outer" className={location.pathname === '/outer' ? 'active' : ''}>Outer</Link>
                <Link to="/tops" className={location.pathname === '/tops' ? 'active' : ''}>Tops</Link>
                <Link to="/bottoms" className={location.pathname === '/bottoms' ? 'active' : ''}>Bottoms</Link>
                <Link to="/acc" className={location.pathname === '/acc' ? 'active' : ''}>Acc</Link>
                <Link to="/shoes" className={location.pathname === '/shoes' ? 'active' : ''}>Shoes</Link>
            </ul>
            <div className="auth-links">
                {isLoggedIn ? (
                    <span onClick={onLogout} style={{ cursor: 'pointer'}}>Logout</span>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/join">Join</Link>
                    </>
                )}
                <Link to="/mypage">MyPage</Link>
                <Link to="/board">Board</Link>
                <Link to="/cart">Cart(0)</Link>
            </div>
        </nav>
    );
};

export default Navbar;