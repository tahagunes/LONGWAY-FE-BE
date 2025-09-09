import React, { useState } from 'react';
import Modal from 'react-modal';
import './../styles/PasswordRecoveryModal.css';
import { useAlert } from '../utils/AlertContext';

function PasswordRecoveryModal({ isOpen, onClose }) {
    const [email, setEmail] = useState('');

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
    }
    const { showAlert } = useAlert();
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {

            const response = await fetch(`${process.env.REACT_APP_REQUEST_URL}/api/recovery-password`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ enteredEmail: email }),
            });

            const data = await response.json();

            if (response.ok) {
                showAlert({
                    title: 'Başarıyla tamamlandı',
                    text: 'Şifre Sıfırlama Talebi gönderildi',
                    icon: 'info'
                });
            } else {
                showAlert({
                    title: 'Uyarı',
                    text: data.message || "Bir hata oluştu",
                    icon: 'info' // SweetAlert2 ikon tipi
                });

            }

            onClose();
        } catch (error) {
            console.error('Hata:', error);
            showAlert({
                title: 'Uyarı',
                text: "Bir hata oluştu",
                icon: 'info' // SweetAlert2 ikon tipi
            });
        }
    }

    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={onClose}
            contentLabel="Şifremi Unuttum Modalı"
            className="Modal"
        >
            <h2 className="modal-title">Şifremi Unuttum</h2>
            <form onSubmit={handleSubmit} className="modal-form">
                <label>
                    E-posta:
                    <input
                        type="email"
                        value={email}
                        onChange={handleEmailChange}
                        required
                        className="form-input"
                    />
                </label>
                <button type="submit" className="form-button">Gönder</button>
            </form>
        </Modal>
    );
}

export default PasswordRecoveryModal;
