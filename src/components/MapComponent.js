import React, { useState, useRef, useEffect } from 'react';
import { GoogleMap, LoadScript, Marker, StandaloneSearchBox, InfoWindow, DirectionsService, DirectionsRenderer } from '@react-google-maps/api';
import './../styles/MapComponent.css';


const libraries = ["places"];

const MapComponent = ({markers, onLocationChange, onLocationSelect, smallDriverIcon, smallCargoIcon, redMarkerShow }) => {
    const mapStyles = {
        height: '50vh',
        width: '100%'
    };

    const getIconForMarker = (type) => {
        switch (type) {
            case 'driver':
                return smallDriverIcon;
            case 'user':
                return smallCargoIcon;
            default:
                return null;  // Varsayılan bir ikon belirleyebilirsiniz
        }
    };

    const defaultCenter = {
        lat: 38.4237, lng: 27.1428 // İzmir
    };

    const [center, setCenter] = useState(defaultCenter);
    const [selectedLocation, setSelectedLocation] = useState(null);
    const mapRef = useRef();
    const searchBox = useRef(null);

    const handleMapClick = (event) => {
        const lat = event.latLng.lat();
        const lng = event.latLng.lng();
        if (redMarkerShow) {
            setSelectedLocation({ lat: lat, lng: lng });
        }
        const geocoder = new window.google.maps.Geocoder();
        geocoder.geocode({ 'location': { lat: lat, lng: lng } }, (results, status) => {
            if (status === window.google.maps.GeocoderStatus.OK && results[0]) {
                if (typeof onLocationChange === 'function') {
                    onLocationChange(results[0].formatted_address, { lat: lat, lng: lng });
                }
                // Haritada bir konum seçildiğinde bu konumu işleyecek fonksiyon çağrılıyor
                if (typeof onLocationSelect === 'function') {
                    onLocationSelect(results[0].formatted_address, { lat: lat, lng: lng });
                }
            } else {
                console.error('Geocoder failed due to: ' + status);
            }
        });
    };


    const onPlacesChanged = () => {
        const places = searchBox.current.getPlaces();
        if (places && places.length > 0) {
            const place = places[0];
            if (place.geometry) {
                const newCenter = {
                    lat: place.geometry.location.lat(),
                    lng: place.geometry.location.lng()
                };
                setCenter(newCenter);
                setSelectedLocation(newCenter);
                if (typeof onLocationChange === 'function') {
                    onLocationChange(place.formatted_address, newCenter);
                }
            }
        }
    };
    const [selectedMarker, setSelectedMarker] = useState(null);

    const handleMarkerClick = (marker) => {
        setSelectedMarker(marker);
    };

    const handleInfoWindowClose = () => {
        setSelectedMarker(null);
    };

    return (
        <LoadScript googleMapsApiKey={process.env.REACT_APP_GOOGLE_MAP_API} libraries={libraries}>
            
                <GoogleMap
                mapContainerStyle={mapStyles}
                zoom={13}
                center={center}
                onClick={handleMapClick}
                ref={mapRef}
            >
                    <>
                        <StandaloneSearchBox
                            onLoad={ref => searchBox.current = ref}
                            onPlacesChanged={onPlacesChanged}
                        >
                            <input
                                type="text"
                                placeholder="Konum ara..."
                                style={{
                                    boxSizing: `border-box`,
                                    border: `1px solid transparent`,
                                    width: `240px`,
                                    height: `32px`,
                                    marginTop: `10px`,
                                    padding: `0 12px`,
                                    borderRadius: `3px`,
                                    boxShadow: `0 2px 6px rgba(0, 0, 0, 0.3)`,
                                    fontSize: `14px`,
                                    outline: `none`,
                                    textOverflow: `ellipses`,
                                    position: "absolute",
                                    left: "50%",
                                    marginLeft: "-120px"
                                }}
                            />
                        </StandaloneSearchBox>

                        {selectedLocation && <Marker position={selectedLocation} />}

                        {markers &&
                            markers.map((marker, index) => (
                                <Marker
                                    key={index}
                                    position={marker.location}
                                    icon={getIconForMarker(marker.type)}
                                    onClick={() => handleMarkerClick(marker)}
                                />
                            ))}

                        {selectedMarker && (
                            <InfoWindow
                                position={selectedMarker.location}
                                onCloseClick={handleInfoWindowClose}
                            >
                                <div className='info-window-content'>
                                    {selectedMarker.name.split('\n').map((line, index) => (
                                        <p key={index}>{line}</p>
                                    ))}
                                </div>
                            </InfoWindow>
                        )}
                    </>
                



            </GoogleMap>
          

            
        </LoadScript>
    );
}

export default MapComponent;
