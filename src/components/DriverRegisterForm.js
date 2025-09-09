import React, { useState } from 'react';
import uuid from 'react-uuid';
import './../styles/RegisterForms.css';
import {useNavigate } from 'react-router-dom';

const DriverRegisterForm = () => {
  const history = useNavigate();  // useHistory hook'unu kullanarak bir history nesnesi oluşturun.
  const [showModal, setShowModal] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [emptyFields, setEmptyFields] = useState([]); // Boş alanların isimlerini tutacak bir state
  const [emailError, setEmailError] = useState("");

  function validateForm() {
    const fields = ["profile_image", "email", "password", "name", "surname", "phone", 
                    "license_type", "address", "plate_number", "vehicle_type",
                    "vehicle_brand","vehicle_model","vehicle_year"];
    const empty = [];

    fields.forEach(field => {
      if (!formData[field]) {
        empty.push(field);
      }
    });

    // Email Kontrolü
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailRegex.test(formData.email)) {
      empty.push("emailFormat");
    }

    // Password Kontrolleri
    if (formData.password.length < 8) {
      empty.push("passwordLength");
    }

    const hasNumber = /\d/;
    const hasPunctuation = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/;
    const hasUppercase = /[A-Z]/;

    if (!hasNumber.test(formData.password)) {
      empty.push("passwordNumber");
    }
    if (!hasPunctuation.test(formData.password)) {
      empty.push("passwordPunctuation");
    }
    if (!hasUppercase.test(formData.password)) {
      empty.push("passwordUppercase");
    }

    // Phone Number Kontrolü
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(formData.phone)) {
      empty.push("phoneFormat");
    }

    // Plaka numarası için regex
    const plateNumberRegex = /^(?:[0-8]?[1-9] [A-Z] \d{4}|[0-8]?[1-9] [A-Z]{2} \d{3,4}|[0-8]?[1-9] [A-Z]{3} \d{2,3})$/;
    if (!plateNumberRegex.test(formData.plate_number)) {
      empty.push("plateNumberFormat");
    }

    setEmptyFields(empty);
    return empty.length === 0;
}

  const [formData, setFormData] = useState({    
    driver_id: '',
    email: '',
    password: '',
    name: '',
    surname: '',
    phone: '',
    license_type: '',
    address: '',
    plate_number: '',
    vehicle_type: '',
    vehicle_brand: '',
    vehicle_model: '',
    vehicle_year: ''
  });

  function handleInputChange(event) {
    if(event.target.files!=null){
      
      setImageFile(event.target.files[0]);
    }
    const { name, value } = event.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  }

  function handleRegister(event) {
    event.preventDefault();
    if (!validateForm()) {
      
      return console.log("Form is not valid"); // Eğer form geçerli değilse, geri dön
    }
    

    // UUID oluşturuluyor
    const uniqueId = uuid();
  
    const dataToSend = new FormData();
    dataToSend.append('driver_id', uniqueId);
    dataToSend.append('email', formData.email);
    dataToSend.append('password', formData.password);
    dataToSend.append('name', formData.name);
    dataToSend.append('surname', formData.surname);
    dataToSend.append('phone', formData.phone);
    dataToSend.append('license_type', formData.license_type);
    dataToSend.append('address', formData.address);
    dataToSend.append('plate_number', formData.plate_number);
    dataToSend.append('vehicle_type', formData.vehicle_type);
    dataToSend.append('vehicle_brand', formData.vehicle_brand);
    dataToSend.append('vehicle_model', formData.vehicle_model);
    dataToSend.append('vehicle_year', formData.vehicle_year);
    if (imageFile) {
      dataToSend.append('profile_image', imageFile);
    }
    
    fetch(`${process.env.REACT_APP_REQUEST_URL}/api/register-driver`, {
      method: 'POST',
      body: dataToSend, // FormData nesnesi buraya ekleniyor
    })
    .then(response => response.json()) // JSON'a dönüştür
    .then(data => {
      if(data.message === 'This email is already registered in driverUser table.' || data.message === 'This email is already registered in user table.') {
          setEmailError("This email is already registered!");         
            
            return;
        }
        else{
          setShowModal(true);
            setTimeout(() => {       
              setShowModal(false);
              history("/Login");  // Sadece redirect true ise yönlendirme gerçekleşir
          
      }, 2000);
          
        }
    })
    .catch(error => {
        console.error('Error:', error);
        
        
    });
   
    };

  return (
    <div>
      {showModal && (
        <div className="modal-overlay-r">
          <div className="modal-content-r">
            <p>Kayıt Yapılıyor!</p>
            <p>Yönlendiriliyorsunuz...</p>
          </div>
        </div>
      )}
      <h1>Sürücü Kayıt</h1>
      <form className="form-center" onSubmit={handleRegister}>
      {emptyFields.includes("profile_image") && <div className="error-message">Profil resmi gereklidir!</div>}
      <label>Profil Resmi:
          <input
            type="file"
            name="profile_image"
            accept="image/*" // Sadece resim dosyalarını kabul edin
            onChange={handleInputChange} // Resim değişikliğini işleyen bir fonksiyon
          />
        </label>
        {emptyFields.includes("emailFormat") && <div className="error-message">Geçersiz e-posta formatı!</div>}
        {emptyFields.includes("email") && <div className="error-message">E-posta alanı boş bırakılamaz!</div>}
        {emailError && <div className="error-message">{emailError}</div>}
      <label>E-Posta: 
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleInputChange}
          />
        </label>
        {emptyFields.includes("password") && <div className="error-message">Parola alanı boş bırakılamaz!</div>}
        {emptyFields.includes("passwordLength") && <div className="error-message">Parola en az 8 karakter olmalıdır!</div>}
        {emptyFields.includes("passwordNumber") && <div className="error-message">Parola en az bir rakam içermelidir!</div>}
        {emptyFields.includes("passwordPunctuation") && <div className="error-message">Parola en az bir özel karakter içermelidir (!@#$%^&*()_+... gibi)</div>}
        {emptyFields.includes("passwordUppercase") && <div className="error-message">Parola en az bir büyük harf içermelidir!</div>}
        <label>Şifre: 
          <input 
            type="password" 
            name="password"
            value={formData.password}
            onChange={handleInputChange}
          />
        </label>
        {emptyFields.includes("name") && <div className="error-message">Ad alanı boş bırakılamaz!</div>}

        <label>İsim: 
          <input 
            type="text" 
            name="name"
            value={formData.name}
            onChange={handleInputChange}
          />
        </label>
        {emptyFields.includes("surname") && <div className="error-message">Soyad alanı boş bırakılamaz!</div>}

        <label>Soyad: 
          <input 
            type="text" 
            name="surname"
            value={formData.surname}
            onChange={handleInputChange}
          />
        </label>
        {emptyFields.includes("phone") && <div className="error-message">Telefon numarası boş bırakılamaz!</div>}
        {emptyFields.includes("phoneFormat") && <div className="error-message">Telefon numarası geçerli değil! (10 haneli olmalı)</div>}
        <label>Telefon numarası: 
          <input 
            type="text" 
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
          />
        </label>
        {emptyFields.includes("license_type") && <div className="error-message">Ehliyet tipi boş bırakılamaz!</div>}

        <label>Ehliyet Tipi: 
          <input 
            type="text" 
            name="license_type"
            value={formData.license_type}
            onChange={handleInputChange}
          />
        </label>
        {emptyFields.includes("address") && <div className="error-message">Adres boş bırakılamaz!</div>}

        <label>Adres: 
          <input 
            type="text" 
            name="address"
            value={formData.address}
            onChange={handleInputChange}
          />
        </label>
        {emptyFields.includes("plate_number") && <div className="error-message">Plaka numarası boş bırakılamaz!</div>}
        {emptyFields.includes("plateNumberFormat") && <div className="error-message">Geçersiz plaka formatı! Plakada ki harfler büyük yazılmalıdır.</div>}
        <label>Plaka Numarası: 
          <input 
            type="text" 
            name="plate_number"
            value={formData.plate_number}
            onChange={handleInputChange}
          />
        </label>
        {emptyFields.includes("vehicle_type") && <div className="error-message">Araç tipi boş bırakılamaz!</div>}

        <label>Araç Tipi: 
          <input 
            type="text" 
            name="vehicle_type"
            value={formData.vehicle_type}
            onChange={handleInputChange}
          />
        </label>
        {emptyFields.includes("vehicle_brand") && <div className="error-message">Araç markası boş bırakılamaz!</div>}

        <label>Araç Markası: 
          <input 
            type="text" 
            name="vehicle_brand"
            value={formData.vehicle_brand}
            onChange={handleInputChange}
          />
        </label>
        {emptyFields.includes("vehicle_model") && <div className="error-message">Araç modeli boş bırakılamaz!</div>}

        <label>Araç Modeli: 
          <input 
            type="text" 
            name="vehicle_model"
            value={formData.vehicle_model}
            onChange={handleInputChange}
          />
        </label>
        {emptyFields.includes("vehicle_year") && <div className="error-message">Araç yılı boş bırakılamaz!</div>} 

        <label>Araç Yılı: 
          <input 
            type="text" 
            name="vehicle_year"
            value={formData.vehicle_year}
            onChange={handleInputChange}
          />
        </label>


        <button type="submit">Kayıt Ol!</button>
      </form>
    </div>
  );
};

export default DriverRegisterForm;
