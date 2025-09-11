import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { CartProvider } from './components/CartContext';
import { BrowserRouter as Router } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <CartProvider> 
    <Router> {/* Router로 App을 감싸기 */}
      <App />
    </Router>
  </CartProvider>
);