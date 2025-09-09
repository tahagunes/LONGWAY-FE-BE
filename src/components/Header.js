import React, { useState, useContext, useEffect } from 'react';
import './../styles/Header.css';
import logo from '../assets/logo.png';  // Logoyu import ettik
import { Link, useNavigate ,useLocation } from 'react-router-dom';
import UserContext from './../utils/UserContext';
import './../styles/Login.css'


const Header = () => {
  const history = useNavigate();  // useHistory hook'unu kullanarak bir history nesnesi oluşturun.
  const { user, setUser } = useContext(UserContext);
  const [showModal, setShowModal] = useState(false);
  const location = useLocation();


  const handleLogout = (event) => {
    setShowModal(true);
    event.preventDefault();
    setUser(null);  // Kullanıcı durumunu sıfırlayın
    localStorage.removeItem('loggedInUser');  // LocalStorage'dan kullanıcı bilgisini kaldırın
    setTimeout(() => {
      setShowModal(false);
      // Ardından kullanıcıyı ana sayfaya yönlendirin
      history("/Home");
    }, 2000);  // Örnek olarak 2 saniye sonra kapatmak için
  };
  return (
    <div className="header-container" >
      {showModal && (
  <div className="modal-overlay">
    <div className="modal-content">
      <p>Çıkış yapılıyor!</p>
      <p>Yönlendiriliyorsunuz...</p>
    </div>
  </div>
)}
      <Link to="/Home">
        <div className="header-right">
          <img className="header-img"src={logo} />
        </div>
      </Link>
      <div className="header-items">
          
        <a href="/Jobs" className={`header-item ${location.pathname === '/Jobs' ? 'active' : ''}`}>
            Yük İlanları
        </a>
        <a href="/Drivers" className={`header-item ${location.pathname === '/Drivers' ? 'active' : ''}`}>
            Şoför İlanları
        </a>
        {
            (user != null) ? (
                <>
                    <a href="/Postings" className={`header-item ${location.pathname === '/Postings' ? 'active' : ''}`}>
                      Harita
                    </a>
                    <a href="/Account" className={`header-item ${location.pathname === '/Account' ? 'active' : ''}`}>
                        Hesabım
                    </a>
                    <a href="/Home" className={`header-item ${location.pathname === '/Home' ? 'active' : ''}`} onClick={handleLogout}>
                        Çıkış Yap
                    </a>
                </>
            ) : (
                <>
                    <a href="/Login" className={`header-item ${location.pathname === '/Login' ? 'active' : ''}`}>
                        Giriş Yap
                    </a>
                    <a href="/Register" className={`header-item ${location.pathname === '/Register' ? 'active' : ''}`}>
                        Kayıt Ol
                    </a>
                </>
            )
        }
      </div>

    </div>
  );
};

export default Header;
