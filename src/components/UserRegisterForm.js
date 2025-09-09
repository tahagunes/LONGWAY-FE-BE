import './../styles/RegisterForms.css';
import React, { useState } from 'react';
import uuid from 'react-uuid';
import {useNavigate } from 'react-router-dom';
const UserRegisterForm = () => {
  const history = useNavigate();  // useHistory hook'unu kullanarak bir history nesnesi oluşturun.
  const [showModal, setShowModal] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [emptyFields, setEmptyFields] = useState([]); // Boş alanların isimlerini tutacak bir state
  const [emailError, setEmailError] = useState("");
  function validateForm() {
    const fields = ["profile_image", "email", "password", "name", "surname", "phone", "address"];
    const empty = [];

    fields.forEach(field => {
      if (!formData[field]) {
        console.log("field",field)
        empty.push(field);
      }
    });

    // Email Kontrolü
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailRegex.test(formData.email)) {
      console.log("email",formData.email)
      empty.push("emailFormat");
    }

    // Password Kontrolleri
    if (formData.password.length < 8) {
      console.log("pass",formData.password.length)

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

    setEmptyFields(empty);
    return empty.length === 0;
}
  const [formData, setFormData] = useState({
    user_id: '',
    email: '',
    password: '',
    name: '',
    surname: '',
    phone: '',
    address: '',
  });

  function handleInputChange(event) {
    
    if(event.target.files!=null){
      setImageFile(event.target.files[0]);
    }
    const { name, value } = event.target;
    console.log("name", name,"value",value)
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));


  }

  function handleRegister(event) {
   
    event.preventDefault();
    if (!validateForm()) {
      return console.log("Form is not valid ", validateForm); 
    }

    
    // UUID oluşturuluyor
    const uniqueId = uuid();
  
    const dataToSend = new FormData();
    dataToSend.append('user_id', uniqueId);
    console.log("datatosend",dataToSend)
    dataToSend.append('email', formData.email);
    dataToSend.append('password', formData.password);
    dataToSend.append('name', formData.name);
    dataToSend.append('surname', formData.surname);
    dataToSend.append('phone', formData.phone);
    dataToSend.append('address', formData.address);
    if (imageFile) {
      dataToSend.append('profile_image', imageFile);
    }
    let redirect = true;  // Yönlendirme kontrolü için bir değişken
    
    fetch(`${process.env.REACT_APP_REQUEST_URL}/api/register-user`, {
      method: 'POST',
      body: dataToSend, // FormData nesnesi buraya ekleniyor
    })
    .then(response => response.json()) // JSON'a dönüştür
    .then(data => {
      if(data.message === 'This email is already registered in driverUser table.' || data.message === 'This email is already registered in user table.') {
          setEmailError("This email is already registered!");               
            
            // Eğer ekstra bir uyarı mesajı göstermek isterseniz burada ekleyebilirsiniz.
            return;
        }
        else{
          console.log("return",data)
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
      <h1>Kullanıcı Kayıt</h1>
      <form className="form-center" onSubmit={handleRegister}>
      {emptyFields.includes("profile_image") && <div className="error-message">Profil resmi gereklidir!</div>}
          <input
            type="file"
            name="profile_image"
            accept="image/*" // Sadece resim dosyalarını kabul edin
            onChange={handleInputChange} // Resim değişikliğini işleyen bir fonksiyon
          />
        {emptyFields.includes("email") && <div className="error-message">E-posta adresi gereklidir!</div>}
        {emptyFields.includes("emailFormat") && <div className="error-message">Geçersiz e-posta formatı!</div>}
        {emailError && <div className="error-message">{emailError}</div>}
        <label>E-Posta:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
          />
        </label>
        <label>Şifre:
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
          />
        </label>
        {emptyFields.includes("name") && <div className="error-message">İsim gereklidir!</div>}
        <label>İsim:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
          />
        </label>
        {emptyFields.includes("surname") && <div className="error-message">Soyisim gereklidir!</div>}
        <label>Soyad:
          <input
            type="text"
            name="surname"
            value={formData.surname}
            onChange={handleInputChange}
          />
        </label>
        {emptyFields.includes("phone") && <div className="error-message">Telefon numarası gereklidir!</div>}
        {emptyFields.includes("phoneFormat") && <div className="error-message">Geçersiz telefon numarası formatı!</div>}
    
        <label>Telefon Numarası:
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
          />
        </label>
        {emptyFields.includes("address") && <div className="error-message">Adres gereklidir!</div>}
        <label>Adres:
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleInputChange}
          />
        </label>
        <button type="submit" >Kayıt Ol!</button>
      </form>
    </div>
  );
};

export default UserRegisterForm;
