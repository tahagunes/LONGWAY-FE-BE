import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserContext from '../utils/UserContext';
import MapComponent from './MapComponent';
import './../styles/JobAdd.css';


const DriverEdit = ({ driver, setIsEditMode2 }) => {
  const [formError, setFormError] = useState(null);
  const history = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const { user } = useContext(UserContext);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [redMarkerShow, setRedMarkerShow] = useState(true);

  const [formData, setFormData] = useState({
    id: driver.id,
    name: driver.name,
    surname: driver.surname,
    location: driver.location,
    email: driver.email,
    license_type: driver.license_type,
    plate_number: driver.plate_number,
    vehicle_type: driver.vehicle_type,
    vehicle_brand: driver.vehicle_brand,
    vehicle_model: driver.vehicle_model,
    vehicle_year: driver.vehicle_year,
    profile_image: driver.profile_image,
    owner_id: user
  });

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

  const handleCancel = () => {
    setIsEditMode2(false);
  }

  const handleUpdate = (event) => {
    event.preventDefault();
    if (!validateForm()) {
      return;
    }
    setShowModal(true);
    formData.owner_id = user;

    fetch(`${process.env.REACT_APP_REQUEST_URL}/api/mypostings-driver-update`, {
      method: 'PATCH',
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
      setIsEditMode2(false);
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
        <div style={modaloverlay} className="modal-overlay-r">
          <div style={modalcontent}className="modal-content-r">
            <p>Sürücü ilanı güncelleniyor</p>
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

      <form className="job-add-form-center" onSubmit={handleUpdate}>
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
      </form>
      <div style={{ alignItems: 'center', justifyContent: 'center', display: 'flex' }}>
        <button onClick={handleUpdate} style={{ backgroundColor: 'green' }} className='job-add-button '>Kaydet</button>
        <button onClick={handleCancel} style={{ marginLeft: 20, backgroundColor: 'red' }} className='job-add-button '>İptal</button>
      </div>
    </div>
  );
};

export default DriverEdit;

const modaloverlay = {
  position: 'fixed',
  top: '0',
  left: '0',
  right: '0',
  bottom: '0',
  display: 'flex',
  backgroundColor: 'rgba(0, 0, 0, 0.7)',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 1000,
}
const modalcontent = {

  backgroundColor: '#fff',
  padding: '20px',
  borderRadius: '8px',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  width: '80%',
  maxWidth: '400px',
  textAlign: 'center',
}