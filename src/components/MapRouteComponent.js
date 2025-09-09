import React, { useState, useRef, useEffect } from 'react';
import { GoogleMap, LoadScript, Marker, DirectionsService, DirectionsRenderer } from '@react-google-maps/api';
import './../styles/MapComponent.css';

const libraries = ["places"];

const MapComponent = ({ rowData }) => {
    const [directions, setDirections] = useState(null);
    useEffect(() => {
        console.log("route geliyoorrr")

        const timeoutId = setTimeout(() => {
            if (rowData && rowData.location && rowData.destination && window.google && window.google.maps) {
                const directionsService = new window.google.maps.DirectionsService();
                directionsService.route(
                    {
                        origin: rowData.location,
                        destination: rowData.destination,
                        travelMode: window.google.maps.TravelMode.DRIVING,
                    },
                    (result, status) => {
                        if (status === window.google.maps.DirectionsStatus.OK) {
                            setDirections(result);
                            console.log("route geldi")
                        } else {
                            console.log("Error fetching directions", status);
                        }
                    }
                );
            }
        }, 3000); // 3-second delay
        // Clear the timeout when the component unmounts or when rowData changes
        return () => {
            clearTimeout(timeoutId);
        };
    }, [rowData]);

    const mapStyles = {
        height: '50vh',
        width: '100%',
    };

    const defaultCenter = {
        lat: 38.4237,
        lng: 27.1428, // İzmir
    };

    const [center, setCenter] = useState(defaultCenter);

    return (
        <LoadScript googleMapsApiKey={process.env.REACT_APP_GOOGLE_MAP_API} libraries={libraries}>
            {directions &&
                <GoogleMap mapContainerStyle={mapStyles} zoom={13} center={center} >
                    <DirectionsRenderer directions={directions} />
                </GoogleMap>}
        </LoadScript>
    );
};

export default MapComponent;
