
import React, { useEffect, useState, useContext } from 'react';
import './../styles/Postings.css';
import driverIcon from './../assets/driver-icon.png';
import cargoIcon from './../assets/cargo-icon.png';
import MapComponent from './../components/MapComponent';
import UserContext from './../utils/UserContext';

const smallDriverIcon = {
    url: driverIcon,
    size: { width: 50, height: 50 },
    anchor: { x: 15, y: 50 },
    scaledSize: { width: 30, height: 30 }
};

const smallCargoIcon = {
    url: cargoIcon,
    size: { width: 50, height: 50 },
    anchor: { x: 15, y: 50 },
    scaledSize: { width: 30, height: 30 }
};

async function getLatLngFromAddress(address) {
    const apiKey = process.env.REACT_APP_GOOGLE_MAP_API;
    try {
        const response = await fetch(`https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`);
        const data = await response.json();
        if (data.status === 'OK') {
            return data.results[0].geometry.location;
        } else {
            console.error(`Error for address ${address}:`, data.status);
            return null;
        }
    } catch (error) {
        console.error(`Failed for address ${address}:`, error);
        return null;
    }
}

const Postings = () => {
    const [jobs, setJobs] = useState([]);
    const [drivers, setDrivers] = useState([]);
    const [selected, setSelected] = useState(null);
    const [locations, setLocations] = useState([]);
    const [filter, setFilter] = useState("all");
    const [redMarkerShow, setRedMarkerShow] = useState(false);
    const { user } = useContext(UserContext);
    const [isLogged, setIsLogged] = useState(false)
    useEffect(() => {
        if (user) {
            setIsLogged(true)
        }
    }, [user]);
    const filteredLocations = locations.filter(location => {
        if (filter === "all") return true;
        if (filter === "jobs") return location.type === 'user';
        if (filter === "drivers") return location.type === 'driver';
        return false;
    });
    useEffect(() => {
        fetch(`${process.env.REACT_APP_REQUEST_URL}/api/jobs-get`)
            .then(response => response.json())
            .then(data => setJobs(data))
            .catch(error => console.error('Error:', error));
    }, []);

    useEffect(() => {
        fetch(`${process.env.REACT_APP_REQUEST_URL}/api/drivers-get`)
            .then(response => response.json())
            .then(data => setDrivers(data))
            .catch(error => console.error('Error:', error));
    }, []);

    useEffect(() => {
        async function fetchLocations() {
            const coords = await Promise.all(jobs.map(job => getLatLngFromAddress(job.location)));
            const validCoords = coords.filter(coord => coord !== null);

            const newLocations = validCoords.map((coord, index) => ({
                name: `Company: ${jobs[index].company}
                        Type: ${jobs[index].type}
                        Distance: ${jobs[index].distance} 
                        Payment: ${jobs[index].payment} 
                        Weight: ${jobs[index].weight} 
                        Volume: ${jobs[index].volume} 
                        Delivery Date: ${jobs[index].delivery_date}
                        Urgency: ${jobs[index].urgency}`,
                location: coord,
                type: 'user'
            }));

            setLocations(prevLocations => [...prevLocations, ...newLocations]);
        }

        async function fetchLocationsD() {
            const coordsD = await Promise.all(drivers.map(driver => getLatLngFromAddress(driver.location)));

            const newLocationsD = coordsD.map((coord, index) => ({
                name: `Name: ${drivers[index].name}
                       Surname: ${drivers[index].surname}
                       Email: ${drivers[index].email} 
                       Plate Number: ${drivers[index].plate_number} 
                       License Type: ${drivers[index].license_type} 
                       Vehicle Brand: ${drivers[index].vehicle_brand} 
                       Vehicle Model: ${drivers[index].vehicle_model}
                       Vehicle Year: ${drivers[index].vehicle_year}`,
                location: coord,
                type: 'driver'
            }));

            setLocations(prevLocations => [...prevLocations, ...newLocationsD]);
        }

        if (jobs && jobs.length > 0) fetchLocations();
        if (drivers && drivers.length > 0) fetchLocationsD();
    }, [jobs, drivers]);

    return (
        <div>
            {isLogged ? (
                <div className="postings-container">
                    <MapComponent
                        apiKey={process.env.REACT_APP_GOOGLE_MAP_API}
                        markers={filteredLocations}
                        selected={selected}
                        onSelectMarker={setSelected}
                        onCloseInfoWindow={() => setSelected(null)}
                        smallDriverIcon={smallDriverIcon}
                        smallCargoIcon={smallCargoIcon}
                        redMarkerShow={redMarkerShow}
                    />
                    <div className="posting-button-container">
                        <button onClick={() => setFilter("all")}>Tüm İlanlar</button>
                        <button onClick={() => setFilter("jobs")}>İş İlanları</button>
                        <button onClick={() => setFilter("drivers")}>Sürücü İlanları</button>
                    </div>
                </div>) : (
                <div style={{ justifyContent: 'center', alignContent: 'center', display: 'flex', color: 'red' }}>
                    <p>Haritayı görmek için giriş yapmalısınız...</p>
                </div>)}
        </div>
    );
};

export default Postings;

