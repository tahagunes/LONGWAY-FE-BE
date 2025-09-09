import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './../styles/PasswordResetForm.css';
import { useAlert } from '../utils/AlertContext';
function PasswordResetForm() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isValidUID, setIsValidUID] = useState(true);
    const [success, setSuccess] = useState(false);  // Başarılı olup olmadığını kontrol etmek için yeni bir state
    const { uid } = useParams();
    const { showAlert } = useAlert();
    useEffect(() => {
        
        fetch(`${process.env.REACT_APP_REQUEST_URL}/reset-password/${uid}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                if (data.success === false) {
                    alert(data.message);
                    setIsValidUID(false);
                }
            })
            .catch(error => {
                console.error("API error:", error.message);
                showAlert({
                    title: 'Uyarı',
                    text: 'Bu bir uyarı mesajıdır!',
                    icon: 'info' // SweetAlert2 ikon tipi
                  });
            });
    }, [uid]);

    const handlePasswordChange = e => {
        setPassword(e.target.value);
    };

    const handleConfirmPasswordChange = e => {
        setConfirmPassword(e.target.value);
    };

    const handleSubmit = e => {
        e.preventDefault();

        if (password !== confirmPassword) {
            showAlert({
                title: 'Başarısız',
                text: 'Şifreler uyuşmuyor',
                icon: 'info' // SweetAlert2 ikon tipi
              });
            return;
        }

        fetch(`${process.env.REACT_APP_REQUEST_URL}/api/reset-password/confirm/${uid}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                newPassword: password
            })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            if (data.success) {
                //alert('Şifre başarıyla güncellendi!');
                setSuccess(true);  // İşlem başarılı olduysa, success durumunu true yap.
            } else {
                showAlert({
                    title: 'Hata',
                    text: 'Şifre güncellenirken hata oluştu!',
                    icon: 'info' // SweetAlert2 ikon tipi
                  });
            }
        })
        .catch(error => {
            console.error("API error:", error.message);
            showAlert({
                title: 'Uyarı',
                text: 'Bir hata oluştu!',
                icon: 'info' // SweetAlert2 ikon tipi
              });
        });
    };

    // Eğer success true ise başarılı bir mesaj göster.
    if (success) {
        return <div className='password-reset-form-success'>Şifre başarıyla güncellendi! Giriş yapabilirsiniz.</div>;
    }

    // Eğer isValidUID false ise hata mesajı göster.
    if (!isValidUID) {
        return <div className='password-reset-form-success'>Geçersiz veya süresi dolmuş bağlantı.</div>;
    }

    return (
        <div className="password-reset-form-container">
            <h2>Şifre Sıfırlama</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Yeni Şifre:</label>
                    <input 
                        type="password" 
                        value={password} 
                        onChange={handlePasswordChange} 
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Şifre Tekrar:</label>
                    <input 
                        type="password" 
                        value={confirmPassword} 
                        onChange={handleConfirmPasswordChange} 
                        required
                    />
                </div>
                <button type="submit">Güncelle</button>
            </form>
        </div>
    );
}

export default PasswordResetForm;
