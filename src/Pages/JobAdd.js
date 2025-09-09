import React, { useState, useContext, useEffect } from 'react';

import { useNavigate } from 'react-router-dom';
import UserContext from './../utils/UserContext';
import MapComponent from './../components/MapComponent'
import lockIcon from './../assets/check.png';
import './../styles/JobAdd.css';
const JobAdd = () => {
  const [formError, setFormError] = useState(null);
  const history = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const { user } = useContext(UserContext);
  const [locationLocked, setLocationLocked] = useState(false);
  const [redMarkerShow,setRedMarkerShow]= useState(true);
  const toggleLocationLock = () => {
    setLocationLocked(prevLocked => !prevLocked);
  };
  const [formData, setFormData] = useState({
    company: '',
    type: '',
    location: '',
    destination: '',
    distance: '',
    payment: '',
    weight: '',
    volume: '',
    delivery_date: '',
    urgency: '',
    owner_id: user
  });

  const [selectedLocation, setSelectedLocation] = useState(null);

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

  function handleInputChange(event) {
    if (locationLocked && event.target.name === 'location') {
      return;
    }
    const { name, value } = event.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value,
    }));
    const toggleLocationLock = () => {
      setLocationLocked(!locationLocked);
    };
  }

  const handleLocationSelect = (address, location) => {
    if (!locationLocked) {
      setFormData(prevData => ({ ...prevData, location: address }));
    }
    setFormData(prevData => ({ ...prevData, destination: address }));
    setSelectedLocation(location);
  };
  const lockDestination = () => {
    if (selectedLocation) {
      setFormData(prevData => ({ ...prevData, destination: formData.location }));
    }
  };
  function handleRegister(event) {
    event.preventDefault();

    if (!validateForm()) return;

    if (!formData.owner_id) {
      console.warn('Owner ID is null. Trying to refetch the owner ID...');
      const updatedOwnerId = user;
      if (!updatedOwnerId) {
        console.error('Failed to fetch the owner ID. Aborting...');
        return;
      }
      setFormData(prevData => ({
        ...prevData,
        owner_id: updatedOwnerId
      }));
      return;
    }

    setShowModal(true);

    console.log(JSON.stringify(formData));
    fetch(`${process.env.REACT_APP_REQUEST_URL}/api/jobs-posting`, {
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
      history("/Jobs");
    }, 2000);
  }

  return (
    <div className='job-add-container'>
      {showModal && (
        <div className="modal-overlay-r">
          <div className="modal-content-r">
            <p>iş ilanı ekleniyor</p>
            <p>Yönlendiriliyorsunuz...</p>
          </div>
        </div>
      )}

      <MapComponent
        className="job-add-map"
        onLocationChange={handleLocationSelect}
        onLocationSelect={handleLocationSelect} // Yeni eklenen özellik
        redMarkerShow={redMarkerShow}//kırmızı marker göstermek için
      />


      <form className="job-add-form-center" onSubmit={handleRegister}>
        {formError && <p style={{ color: 'red' }}>{formError}</p>}
        <div >
          <div className='job-add-location-container'>
            <label>Yük Konumu:
              <input
                type="text"
                className='job-add-label'
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                disabled={locationLocked}
              />    
          <div >         
            Konumu onayla
          <img style={{marginLeft:2,width: '20px',height: '20px'}}src={lockIcon} onClick={toggleLocationLock} alt="Kilitle" />
          </div>

            </label>
            
          </div>

          <label>Yükün Gideceği Konum:
            <input
              type="text"
              className='job-add-label'
              name="destination"
              value={formData.destination}
              onChange={handleInputChange}
            />
          </label>
          <label>Şirket:
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
            />
          </label>
          <label>Tür:
            <input
              type="text"
              className='job-add-label'
              name="type"
              value={formData.type}
              onChange={handleInputChange}
            />
          </label>
          <label>Mesafe:
            <input
              type="text"
              className='job-add-label'
              name="distance"
              value={formData.distance}
              onChange={handleInputChange}
            />
          </label>
          <label>Ödeme Şekli:
            <input
              type="text"
              className='job-add-label'
              name="payment"
              value={formData.payment}
              onChange={handleInputChange}
            />
          </label>
          <label>Ağırlık:
            <input
              type="text"
              className='job-add-label'
              name="weight"
              value={formData.weight}
              onChange={handleInputChange}
            />
          </label>
          <label>Hacim:
            <input
              type="text"
              className='job-add-label'
              name="volume"
              value={formData.volume}
              onChange={handleInputChange}
            />
          </label>
          <label>Teslim Tarihi:
            <input
              type="date"
              className='job-add-label'
              name="delivery_date"
              value={formData.delivery_date}
              onChange={handleInputChange}
            />
          </label>
          <label>Aciliyet:
            <input
              type="text"
              className='job-add-label'
              name="urgency"
              value={formData.urgency}
              onChange={handleInputChange}
            />
          </label>
          <button className='job-add-button '>Ekle</button>
        </div>

      </form>
    </div>
  );
};

export default JobAdd;
