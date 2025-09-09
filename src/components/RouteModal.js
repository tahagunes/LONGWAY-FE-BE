import React from 'react';
import './../styles/RouteModal.css'
import MapComponent from './MapComponent'
const RouteModal = ({ rowData, onHideModal }) => {
    return (
        <div>
            <span style={{ backgroundColor: 'yellow' }} onClick={onHideModal}>Geri dön</span>
            <MapComponent
                apiKey={process.env.REACT_APP_GOOGLE_MAP_API}
                rowData={rowData}
            />
        </div>
    );
};

export default RouteModal;
