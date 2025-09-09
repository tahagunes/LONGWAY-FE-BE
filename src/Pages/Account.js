import React, { useEffect, useState, useContext } from 'react';
import UserContext from './../utils/UserContext';
import Menu from './../components/AccountMenu';
import ChangePassword from './../components/PasswordChange';
import EmailResetPage from './../components/EmailResetPage';
import UserForm from './../components/AccountEditUserModal';
import DriverForm from './../components/AccountEditDriverUserModal';
import MyPostings from './../components/MyPostings'
import { useAlert } from '../utils/AlertContext';
import './../styles/Account.css';

const Account = () => {
    const { user } = useContext(UserContext);
    const [userInfo, setUserInfo] = useState(null);
    const [userType, setUserType] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const { showAlert } = useAlert();
    const [activeSection, setActiveSection] = useState('profile'); // profil bilgileri varsayılan olarak görüntülenir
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

    const updateUserInformation = async (endpoint) => {
        const formData = new FormData();
        Object.entries(userInfo).forEach(([key, value]) => {
            formData.append(key, value);
        });

        const response = await fetch(endpoint, {
            method: 'POST',
            body: formData,
        });

        if (response.ok) {
            await response.json();
            setIsEditing(false);
            setShowModal(true);
            setTimeout(() => setShowModal(false), 2000);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Boş bilgi kontrolü
        const requiredFields = ['email', 'password', 'name', 'surname', 'phone', 'address'];
        if (userType === 'driver') {
            requiredFields.push('license_type', 'plate_number', 'vehicle_type', 'vehicle_brand', 'vehicle_model', 'vehicle_year');
        }

        if (requiredFields.some(field => !userInfo[field])) {
            showAlert({
                title: 'Uyarı',
                text: 'Lütfen tüm alanları doldurun',
                icon: 'info'
            });
        }

        const endpoint = userType === 'user'
            ? `${process.env.REACT_APP_REQUEST_URL}/api/updateUserInfo/${user}`
            : `${process.env.REACT_APP_REQUEST_URL}/api/updateDriverUserInfo/${user}`;

        updateUserInformation(endpoint);
    };
    if (isEditing) {
        return userType === 'driver' ? (
            <DriverForm userInfo={userInfo} setUserInfo={setUserInfo} handleSubmit={handleSubmit} setIsEditing={setIsEditing} />
        ) : (
            <UserForm userInfo={userInfo} setUserInfo={setUserInfo} handleSubmit={handleSubmit} setIsEditing={setIsEditing} />
        );
    }
    return (
        <div className='account-container'>
            <div className='account-menu-container'>
                <Menu activeSection={activeSection} onChangeSection={setActiveSection} />
            </div>

            {activeSection === 'profile' && userInfo ? (
                <div className='account-user-info'>
                    <img src={userInfo.profile_image} alt="Profil Resmi" className='account-profil-image' />
                    <UserInfoDisplay userType={userType} userInfo={userInfo} className='account-profil-text' />
                    {userInfo && <button className='account-buton' onClick={() => setIsEditing(true)}>Düzenle</button>}
                </div>
            ) : activeSection === 'listings' ? (
                // İlanlarınız bölümü burada (daha önce verilmediği için burayı doldurmadım)
                <div className='account-listings'>İlanlarınız bölümü içeriği...</div>
            ) : activeSection === 'password' ? (
                <div className='account-change-password'>
                    <ChangePassword />
                </div>
            ) : activeSection === 'email' ? (
                // Mail değiştirme bölümü burada (daha önce verilmediği için burayı doldurmadım)
                <EmailResetPage />
            ) : activeSection === 'MyPostings' ? (
                // Mail değiştirme bölümü burada (daha önce verilmediği için burayı doldurmadım)
                <MyPostings />
            ) : (
                <p className='account-warning-text'>Giriş yapılmadı. Lütfen giriş yapın.</p>
            )}
        </div>
    );
};

const UserInfoDisplay = ({ userType, userInfo }) => {
    const commonFields = [
        { label: "E-Posta", key: "email" },
        { label: "İsim", key: "name" },
        { label: "Soyad", key: "surname" },
        { label: "Telefon Numarası", key: "phone" },
    ];

    const driverFields = [
        { label: "Ehliyet Tipi", key: "license_type" },
        { label: "Plaka Numarası", key: "plate_number" },
        { label: "Araç Tipi", key: "vehicle_type" },
        { label: "Araç Markası", key: "vehicle_brand" },
        { label: "Araç Modeli", key: "vehicle_model" },
        { label: "Araç Yılı", key: "vehicle_year" },
    ];

    return (
        <div className="user-info-display">
            {commonFields.map(field => (
                <p key={field.key}>{field.label}: {userInfo[field.key]}</p>
            ))}
            {userType === 'driver' && driverFields.map(field => (
                <p key={field.key}>{field.label}: {userInfo[field.key]}</p>
            ))}
        </div>
    );

};

export default Account;
