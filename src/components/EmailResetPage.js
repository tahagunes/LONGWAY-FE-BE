import React, { useState, useContext, useEffect } from "react";
import './../styles/EmailResetPage.css';
import UserContext from './../utils/UserContext';

const EmailResetPage = () => {
  const { user } = useContext(UserContext);
  const [userInfo, setUserInfo] = useState(null);
  const [newEmail, setNewEmail] = useState("");
  const [confirmNewEmail, setConfirmNewEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [isResetRequested, setIsResetRequested] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isFormEnabled, setIsFormEnabled] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  useEffect(() => {
    if (user) {
      
        fetch(`${process.env.REACT_APP_REQUEST_URL}/api/getUserInfo/${user}`)
            .then(response => response.json())
            .then(data => {
                setUserInfo(data.data);
            });
    }
  }, [user]);

  const displayError = (message) => {
    setErrorMessage(message);
    setTimeout(() => setErrorMessage(""), 5000);
  };

  const sendResetRequest = () => {
    if (!userInfo || !emailRegex.test(userInfo.email)) {
      displayError("Geçersiz e-posta adresi.");
      return;
    }
    setIsFormEnabled(true);
    setIsLoading(true);
    
    fetch(`${process.env.REACT_APP_REQUEST_URL}/api/recovery-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email: userInfo.email })
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .then(data => {
      setIsResetRequested(true);
    })
    .catch(error => {
      displayError("E-posta sıfırlama talebi gönderilemedi.");
    })
    .finally(() => setIsLoading(false));
  };

  const resetEmail = () => {
    if (!emailRegex.test(newEmail) || !emailRegex.test(confirmNewEmail)) {
      displayError("Geçersiz yeni e-mail adresi.");
      return;
    }

    if (newEmail !== confirmNewEmail) {
      displayError("E-mail adresleri uyuşmuyor.");
      return;
    }

    setIsLoading(true);
    
    fetch(`${process.env.REACT_APP_REQUEST_URL}/api/update-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ oldEmail: userInfo.email, newEmail, resetCode })
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .then(data => {
      setIsResetRequested(false);
      setNewEmail("");
      setConfirmNewEmail("");
      setResetCode("");
    })
    .catch(error => {
      displayError("E-posta güncelleme işlemi başarısız.");
    })
    .finally(() => setIsLoading(false));
  };

  return (
    <div className="email-reset-page">
      {errorMessage && <p className="error-message">{errorMessage}</p>}

      <div className="old-email-form">
        <button className="email-reset-page-button" onClick={sendResetRequest} disabled={isLoading}>Kod Gönder</button>
      </div>

      <div className="new-email-form">
        <input
          type="email"
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
          className="email-reset-page-input"
          placeholder="Yeni E-mail"
          disabled={!isFormEnabled || isLoading}
        />
        <input
          type="email"
          value={confirmNewEmail}
          onChange={(e) => setConfirmNewEmail(e.target.value)}
          className="email-reset-page-input"
          placeholder="Yeni E-mail Tekrar"
          disabled={!isFormEnabled || isLoading}
        />
        <input
          type="text"
          value={resetCode}
          onChange={(e) => setResetCode(e.target.value)}
          className="email-reset-page-input"
          placeholder="Doğrulama Kodu"
          disabled={!isFormEnabled || isLoading}
        />
        <button  className="email-reset-page-button"onClick={resetEmail} disabled={!isFormEnabled || isLoading}>E-mail Güncelle</button>
      </div>

      {isLoading && <p>Yükleniyor...</p>}
    </div>
  );
};

export default EmailResetPage;
