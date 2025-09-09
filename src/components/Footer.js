import React from 'react';
import './../styles/Footer.css';
import logo from '../assets/logo.png';
import twitterIcon from '../assets/twitter.png';  // Twitter ikonunu içe aktar
import facebookIcon from '../assets/facebook.png'; // Facebook ikonunu içe aktar
import instagramIcon from '../assets/instagram.png'; // Instagram ikonunu içe aktar

const Footer = ({ onContactClick }) => {
  return (
    <div className="footer-container">
      <div className="footer-logo"><img src={logo} alt="Firma Logosu" width="100" /></div>
      
      <div className="footer-contact-social">
        <a href="#" onClick={onContactClick} className="footer-link-item">İletişim</a>
        <div className="footer-social-media">
          <a href="#"><img src={facebookIcon} alt="Facebook" className="social-icon" /></a> 
          <a href="#"><img src={twitterIcon} alt="Twitter" className="social-icon" /></a>
          <a href="#"><img src={instagramIcon} alt="Instagram" className="social-icon" /></a>

        </div>
      </div>
    </div>
  );
};

export default Footer;
