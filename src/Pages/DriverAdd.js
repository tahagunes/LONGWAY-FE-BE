import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserContext from './../utils/UserContext';
import MapComponent from './../components/MapComponent';
import './../styles/JobAdd.css';



const DriverAdd = () => {
  const [formError, setFormError] = useState(null);
  const history = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const { user } = useContext(UserContext);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [redMarkerShow, setRedMarkerShow] = useState(true);

  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    location: '',
    email: '',
    license_type: '',
    plate_number: '',
    vehicle_type: '',
    vehicle_brand: '',
    vehicle_model: '',
    vehicle_year: '',
    profile_image: '',
    owner_id: user
  });

  useEffect(() => {
    fetch(`${process.env.REACT_APP_REQUEST_URL}/api/getUserInfo/${user}`)
      .then(response => response.json())
      .then(data => {
        if (data && data.data) {
          setFormData(prevData => ({
            ...prevData,
            profile_image: data.data.profile_image
          }));
        }
      });
  }, [user]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    if (name === 'location') {
      setFormData(prevData => ({
        ...prevData,
        location: value
      }));
    } else {
      setFormData(prevData => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  const handleRegister = (event) => {
    event.preventDefault();
    if (!validateForm()) {
      return;
    }
    setShowModal(true);
    formData.owner_id = user;

    fetch(`${process.env.REACT_APP_REQUEST_URL}/api/driver-posting`, {
      method: 'POST',
      body: JSON.stringify(formData),
      headers: {
        "content-type": "application/json"
      }
    })
      .then(response => response.text())
      .then(data => console.log(data))
      .catch((error) => console.error('Error:', error));
    setTimeout(() => {
      setShowModal(false);
      history("/Drivers");
    }, 2000);
  };

  function validateForm() {
    for (let field in formData) {
      if (!formData[field] && field !== 'owner_id') {
        setFormError(`Lütfen ${field} alanını doldurun.`);
        return false;
      }
    }
    setFormError(null);
    return true;
  }

  const handleMapChange = (location, address) => {
    setFormData(prevData => ({
      ...prevData,
      location: address
    }));
  };

  return (
    <div className='job-add-container'>
      {showModal && (
        <div className="modal-overlay-r">
          <div className="modal-content-r">
            <p>Sürücü ilanı ekleniyor</p>
            <p>Yönlendiriliyorsunuz...</p>
          </div>
        </div>
      )}

      <MapComponent onLocationChange={(address, location) => {
        setFormData(prevData => ({ ...prevData, location: address }));
        setSelectedLocation(location);
      }} redMarkerShow={redMarkerShow} />

      {/* {selectedLocation && (
        <div>
          Seçilen Konum: {selectedLocation.lat}, {selectedLocation.lng}
          <br />
          Adres: {formData.location}
        </div>
      )} */}

      <form className="job-add-form-center" onSubmit={handleRegister}>
        {formError && <p style={{}}>{formError}</p>}
        <div className='job-add-location-container'>
          <label>Sürücü Konumu:
            <input
              type="text"
              name="location"
              className='job-add-label'
              value={formData.location}
              onChange={handleInputChange}
            />
          </label>
        </div>
        <label>İsim:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
          />
        </label>
        <label>Soyisim:
          <input
            type="text"
            name="surname"
            value={formData.surname}
            onChange={handleInputChange}
          />
        </label>
        <label>E-posta:
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
          />
        </label>
        <label>Ehliyet Türü:
          <input
            type="text"
            name="license_type"
            value={formData.license_type}
            onChange={handleInputChange}
          />
        </label>
        <label>Araç Plakası:
          <input
            type="text"
            name="plate_number"
            value={formData.plate_number}
            onChange={handleInputChange}
          />
        </label>
        <label>Araç Türü:
          <input
            type="text"
            name="vehicle_type"
            value={formData.vehicle_type}
            onChange={handleInputChange}
          />
        </label>
        <label>Araç Markası:
          <input
            type="text"
            name="vehicle_brand"
            value={formData.vehicle_brand}
            onChange={handleInputChange}
          />
        </label>
        <label>Araç Modeli:
          <input
            type="text"
            name="vehicle_model"
            value={formData.vehicle_model}
            onChange={handleInputChange}
          />
        </label>
        <label>Araç Yılı:
          <input
            type="text"
            name="vehicle_year"
            value={formData.vehicle_year}
            onChange={handleInputChange}
          />
        </label>
        <button>İlan Ekle</button>
      </form>
    </div>
  );
};

export default DriverAdd;
