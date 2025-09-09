// Menu.js

import React from 'react';
import './../styles/AccountMenu.css';

const Menu = ({ activeSection, onChangeSection }) => {
    return (
        <div className="menu-for-account-container">
            <button 
                className={`account-menu-button ${activeSection === 'profile' ? 'active' : ''}`} 
                onClick={() => onChangeSection('profile')}>
                Hesap Bilgileri
            </button>
            <button 
                className={`account-menu-button ${activeSection === 'listings' ? 'active' : ''}`} 
                onClick={() => onChangeSection('MyPostings')}>
                İlanlarınız
            </button>
            <button 
                className={`account-menu-button ${activeSection === 'password' ? 'active' : ''}`} 
                onClick={() => onChangeSection('password')}>
                Şifre Değiştirme
            </button>
            <button 
                className={`account-menu-button ${activeSection === 'email' ? 'active' : ''}`} 
                onClick={() => onChangeSection('email')}>
                Mail Değiştirme
            </button>
        </div>
    );
};

export default Menu;
