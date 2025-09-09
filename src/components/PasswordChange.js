import React, { useState, useContext, useEffect } from 'react';
import UserContext from './../utils/UserContext';
import eyeIcon from './../assets/eye-icon.png';
import { useNavigate } from 'react-router-dom';
import './../styles/PasswordChange.css';

const PasswordChange = () => {
    const history = useNavigate();  // useHistory hook'unu kullanarak bir history nesnesi oluşturun.
    const [showModal, setShowModal] = useState(false);
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const { user } = useContext(UserContext);
    const [userInfo, setUserInfo] = useState(null);
    const [userType, setUserType] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        if (user) {
            fetch(`${process.env.REACT_APP_REQUEST_URL}/api/getUserInfo/${user}`)
                .then(response => response.json())
                .then(data => {
                    setUserInfo(data.data);
                    setUserType(data.userTypes);
                });
        }
    }, [user]);

    const [showPassword, setShowPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const validatePassword = (password) => {
        const regex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*\.])(?=.{8,})/;
        return regex.test(password);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validatePassword(newPassword)) {
            setErrorMessage('Şifre en az 8 karakter, bir büyük harf, bir sayı ve bir özel karakter içermelidir.');
            return;
        }

        if (newPassword !== confirmPassword) {
            setErrorMessage('Yeni şifreler eşleşmiyor.');
            return;
        }
        const currentPassword = userInfo && userInfo.password;
        if (oldPassword !== currentPassword) {
            setErrorMessage('Eski şifre hatalı.');
            return;
        }
        setErrorMessage('');
        // Şifre değiştirme işlemini gerçekleştir
        const response = await fetch(`${process.env.REACT_APP_REQUEST_URL}/api/change-password`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: userInfo.email, // Kullanıcının e-postasını kullanabilirsiniz
                password: newPassword, // Yeni şifreyi kullanabilirsiniz
            }),

        });       
        setShowModal(true); 
        setTimeout(() => {            
            history("/account");  // Sadece redirect true ise yönlendirme gerçekleşir            
            setShowModal(false);
        }, 1000);
        history(0)
    };

    return (
        <div className='password-change-container'>
            {showModal ?
                <div className="modal-overlay-r">
                    <div className="modal-content-r">
                        <p>Şifre değiltiriliyor!</p>
                        <p>Yönlendiriliyorsunuz...</p>
                    </div>
                </div>
                : <div>
                    <form onSubmit={handleSubmit} >

                        <div className="password-change-input-container">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Eski Şifre"
                                value={oldPassword}
                                className='password-change-input'
                                onChange={e => setOldPassword(e.target.value)}
                            />
                            <img
                                src={eyeIcon}
                                className='password-change-icon'
                                alt="Toggle Password"
                                onClick={() => setShowPassword(!showPassword)}
                            />
                        </div>
                        <div className="password-change-input-container">
                            <input
                                type={showNewPassword ? "text" : "password"}
                                placeholder="Yeni Şifre"
                                value={newPassword}
                                className='password-change-input'
                                onChange={e => setNewPassword(e.target.value)}
                            />
                            <img
                                src={eyeIcon}
                                className='password-change-icon'
                                alt="Toggle Password"
                                onClick={() => setShowNewPassword(!showNewPassword)}
                            />
                        </div>
                        <div className="password-change-input-container">
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder="Yeni Şifre Tekrar"
                                value={confirmPassword}
                                className='password-change-input'
                                onChange={e => setConfirmPassword(e.target.value)}
                            />
                            <img
                                src={eyeIcon}
                                className='password-change-icon'
                                alt="Toggle Password"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            />
                        </div>
                        <button type="submit" className='password-change-button'>Şifre Değiştir</button>
                    </form>
                    {errorMessage && <p style={{ }}>{errorMessage}</p>}
                </div>}


            <div>

            </div>
        </div>
    );
};

export default PasswordChange;
