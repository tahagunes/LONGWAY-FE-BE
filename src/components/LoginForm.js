import React, { useState, useContext } from "react";
import './../styles/Login.css'; // Stil dosyasını import ettik
import { Link, useNavigate } from 'react-router-dom';
import UserContext from './../utils/UserContext';
import ForgotPasswordModal from '../components/PasswordRecoveryModal';


const LoginForm = () => {
  const { user, setUser } = useContext(UserContext);
  const [userForVerification, setUserForVerification] = useState(null);
  const [userForVerificationToken, setUserForVerificationToken] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [verificationModalText, setVerificationModalText] = useState('Doğrulama Kodunuzu Giriniz:');
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showModalLoginError, setShowModalLoginError] = useState(false);
  const [showModalVerificationError, setShowModalVerificationError] = useState(false);
  const [showModalVerificationSuccess, setShowModalVerificationSuccess] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  }

  const closeModal = () => {
    setIsModalOpen(false);
  }


  const history = useNavigate(); // Yönlendirme için
  let loggedInUser;
  const handleVerificationSubmit = () => {
    if (userForVerification != null && verificationCode === userForVerificationToken) {
      setShowModalVerificationError(false);
      setShowModalVerificationSuccess(true);
      const user_id = userForVerification;

      fetch(`${process.env.REACT_APP_REQUEST_URL}/api/user-verification/${userForVerification}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ user_id }),
      })
      setTimeout(() => {
        setShowModalVerificationSuccess(false);
        // Ardından kullanıcıyı ana sayfaya yönlendirin
      }, 2000);  // Örnek olarak 2 saniye sonra kapatmak için
    }
    else {
      setVerificationModalText('Kod Hatalı');
    }
  }
  // localStorage'a kullanıcıyı kaydetmek ve state'i güncellemek için bu fonksiyonu kullanın
  const handleSetUser = (userData) => {
    setUser(userData); // state'i güncelle
    localStorage.setItem('loggedInUser', JSON.stringify(userData)); // localStorage'a kaydet
    console.log("localStorage'a eklenen kullanıcı:", localStorage.getItem('loggedInUser'));
  };
  function handleLogin() {
    const enteredEmail = username;// email input değerini al
    const enteredPassword = password;// password input değerini al

    try {
      fetch(`${process.env.REACT_APP_REQUEST_URL}/api/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ enteredEmail, enteredPassword }),
      })
        .then(response => response.json())
        .then(data => {
          if (data.user.is_verified === 'false') {//eğer kullanıcı doğrulanmamışsa
            //console.log("doğrulanmamış",data.user)
            //kullanıcı doğrulanmadıysa geri döndürecez
            setShowModalVerificationError(true);
            if (data.user.user_id) { console.log("kullanıcı"); setUserForVerification(data.user.user_id); }
            else { console.log("sürücü"); setUserForVerification(data.user.driver_id); }
            setUserForVerificationToken(data.user.verification_token);
            return;
          }
          if (data.message !== 'User Login Successful' && data.message !== 'Driver Login Successful') {
            console.log(data.message);
            setShowModalLoginError(true);
            setTimeout(() => {
              setShowModalLoginError(false);
            }, 2000);  // Örnek olarak 2 saniye sonra kapatmak için
          } else {
            if (data.message === 'User Login Successful') {
              loggedInUser = data.user.user_id;
              handleSetUser(loggedInUser);  // Başarılı giriş yapıldığında bu fonksiyonu kullanın  
            }
            else { //sürücünün idsini almak için
              loggedInUser = data.user.driver_id;
              handleSetUser(loggedInUser);  // Başarılı giriş yapıldığında bu fonksiyonu kullanın 
            }
            setUser(loggedInUser);
            console.log("giriş yapan : ", loggedInUser);
            setShowModal(true);
            setTimeout(() => {
              setShowModal(false);
              // Ardından kullanıcıyı ana sayfaya yönlendirin
              history("/Home");
            }, 2000);  // Örnek olarak 2 saniye sonra kapatmak için
          }
        })
        .catch(error => {
          console.error('Error:', error);
        });
    }
    catch {

    }
  }

  const handleRegister = () => {
    //alert(`Kayıt olundu: ${username}`);
  };

  return (

    <div className="center-container">
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <p>Giriş başarılı!</p>
            <p>Yönlendiriliyorsunuz...</p>
          </div>
        </div>
      )}
      {showModalLoginError && (
        <div className="modal-overlay">
          <div className="modal-content">
            <p>Email ya da şifre yanlış!</p>
          </div>
        </div>
      )}
      {showModalVerificationSuccess && (
        <div className="modal-overlay">
          <div className="modal-content">
            <p>Hesabınız Doğrulanıyor...</p>
          </div>
        </div>
      )}
      {showModalVerificationError && (
        <div className="modal-overlay">
          <div className="modal-content">
            <p>Hesabınız Doğrulanmamış!</p>
            <p>Lütfen Mailinizi Kontrol ediniz...</p>
            <p>{verificationModalText}</p>
            <input
              type="text"
              maxLength="4"
              placeholder="XXXX"
              pattern="\d{4}"
              title="4 basamaklı numara giriniz"
              className="verification-input"
              value={verificationCode} // input elemanının değeri
              onChange={(e) => setVerificationCode(e.target.value)} // Değer değiştiğinde state'i güncelle
            />
            <button onClick={handleVerificationSubmit} className="verification-button">Doğrula</button>

          </div>
        </div>
      )}
      <div className="form-container">
        <h1>Giriş Yap</h1>
        <div className="form-group">
          <label className="form-label" htmlFor="username">Kullanıcı Adı:</label>
          <input
            className="form-input"
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="password">Şifre:</label>
          <input
            className="form-input"
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div>
          <button className="form-button" onClick={handleLogin}>Giriş Yap</button>
        </div>
        <div>
          <span>Şifrenizi mi unuttunu?  </span>
          <a href="#" onClick={openModal}>Şifremi Unuttum</a>

        </div>
        <div>

          <span>Henüz hesabınız yok mu?  </span>
          <a href="/Register" onClick={handleRegister}>
            Kayıt ol!
          </a>

        </div>
      </div>
    </div>
  );
};

export default LoginForm;
