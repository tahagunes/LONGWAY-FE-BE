import React, { useState } from 'react';
import UserRegisterForm from '../components/UserRegisterForm';
import DriverRegisterForm from '../components/DriverRegisterForm';
import './../styles/Register.css';
import SliderButton from '../components/SliderButton'; 

const Register = () => {
  const [isDriver, setIsDriver] = useState(false);

  const handleSliderChange = () => {
    setIsDriver(prev => !prev);
  };

  const selectedStyle = {
    backgroundColor: '#007BFF',  // Örnek olarak mavi renk seçtim. İstediğiniz renge göre değiştirebilirsiniz.
    padding: '5px 10px',        // Yazı etrafında bir miktar boşluk bırakır.
    borderRadius: '5px',       // Kenarları yumuşatır.
    color: 'white'             // Yazı rengini beyaza döndürür.
  };

  return (
    <div className='register-container'>
      <h1>Kayıt Sayfası</h1>
      
      <div>
        <span style={isDriver ? {} : selectedStyle}>Kullanıcı Kaydı</span>
        <SliderButton isChecked={isDriver} onChange={handleSliderChange} />
        <span style={isDriver ? selectedStyle : {}}>Sürücü Kaydı</span>
      </div>
      <div className='register-content'>
        {isDriver ? <DriverRegisterForm /> : <UserRegisterForm />}
      </div>
      
    </div>
  );
};

export default Register;
