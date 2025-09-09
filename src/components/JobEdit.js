import React, { useState, useContext, useEffect } from 'react';

import { useNavigate } from 'react-router-dom';
import UserContext from '../utils/UserContext';
import MapComponent from './MapComponent'
import lockIcon from './../assets/check.png';
import './../styles/JobAdd.css';

const JobEdit = ({ job, setIsEditMode }) => {
    const [formError, setFormError] = useState(null);
    const history = useNavigate();
    const [showModal, setShowModal] = useState(false);
    const { user } = useContext(UserContext);
    const [locationLocked, setLocationLocked] = useState(false);
    const [redMarkerShow, setRedMarkerShow] = useState(true);
    const toggleLocationLock = () => {
        setLocationLocked(prevLocked => !prevLocked);
    };
    const [formData, setFormData] = useState({
        id: job.id,
        company: job.company,
        type: job.type,
        location: job.location,
        destination: job.destination,
        distance: job.distance,
        payment: job.payment,
        weight: job.weight,
        volume: job.volume,
        delivery_date: job.delivery_date,
        urgency: job.urgency,
        owner_id: job.owner_id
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
    function handleUpdate(event) {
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
        fetch(`${process.env.REACT_APP_REQUEST_URL}/api/mypostings-job-update`, {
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
            setIsEditMode(false);
        }, 2000);
    }

    const handleCancel = () => {
        setIsEditMode(false);
    }
    return (
        <div className='job-add-container'>
            {showModal && (
                <div style={modaloverlay} className="modal-overlay-r">
                    <div style={modalcontent} className="modal-content-r">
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


            <form className="job-add-form-center" onSubmit={handleUpdate}>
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
                                <img style={{ marginLeft: 2, width: '20px', height: '20px' }} src={lockIcon} onClick={toggleLocationLock} alt="Kilitle" />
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
                </div>

            </form>
            <div style={{ alignItems: 'center', justifyContent: 'center', display: 'flex' }}>
                <button onClick={handleUpdate} style={{ backgroundColor: 'green' }} className='job-add-button '>Kaydet</button>
                <button onClick={handleCancel} style={{ marginLeft: 20, backgroundColor: 'red' }} className='job-add-button '>İptal</button>
            </div>
        </div>
    );
};

export default JobEdit;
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