import React, { useEffect, useState, useContext } from 'react'
import UserContext from '../utils/UserContext';
import { Paginator } from 'primereact/paginator';
import { RadioButton } from "primereact/radiobutton";
import './../styles/Drivers.css';
import './../styles/Jobs.css';
import JobEdit from './JobEdit';
import DriverEdit from './DriverEdit';

const MyPostings = () => {
    const [typeFlag, setTypeFlag] = useState(true);
    const [ingredient, setIngredient] = useState('jobs');

    const [jobs, setJobs] = useState([]);
    const [filteredJobs, setFilteredJobs] = useState([]);

    const [drivers, setDrivers] = useState([]);
    const [filteredDrivers, setFilteredDrivers] = useState([]);

    const { user } = useContext(UserContext);

    const [jobFirst, setJobFirst] = useState(0);
    const [driverFirst, setDriverFirst] = useState(0);

    const [rows, setRows] = useState(10);

    const [totalJobsCount, setTotalJobsCount] = useState(0);
    const [totalDriversCount, setTotalDriversCount] = useState(0);

    const [isEditMode, setIsEditMode] = useState(false);
    const [isEditMode2, setIsEditMode2] = useState(false);

    const [jobEditData, setJobEditData] = useState();
    const [driverEditData, setDriverEditData] = useState();

    const [jobDeleteDataFlag,setJobDeleteDataFlag] = useState(false);
    const [driverDeleteDataFlag,setDriverDeleteDataFlag] = useState(false);

    useEffect(() => {
        fetch(`${process.env.REACT_APP_REQUEST_URL}/api/mypostings-get`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ owner_id: user }),
        })
            .then(response => response.json())
            .then(data => {
                console.log("gelen data", data)
                setDrivers(data.driver);
                setJobs(data.job);

                setTotalJobsCount(data.job.length);
                setTotalDriversCount(data.driver.length);

                setFilteredJobs(data.job.slice(0, rows));
                setFilteredDrivers(data.driver.slice(0, rows));

            })
            .catch(error => console.error('Error:', error));
    }, [isEditMode, isEditMode2,jobDeleteDataFlag,driverDeleteDataFlag]);
    const onPageChange = (event) => {
        setJobFirst(event.first);
        console.log("jobfirst", event.jobFirst)
        setFilteredJobs(jobs.slice(event.first, event.first + rows));
    };
    const onPageChange2 = (event) => {
        setDriverFirst(event.first);
        console.log("driverfirst", event.driverFirst)

        setFilteredDrivers(drivers.slice(event.first, event.first + rows));
    };

    function editJob(job) {
        setJobEditData(job);
        setIsEditMode(true);
    }

    function editDriver(driver) {
        setDriverEditData(driver);
        setIsEditMode2(true);
    }

    function deleteJob(job) {
        setJobDeleteDataFlag(true);
        // Fetch ile DELETE isteği yapma
        fetch(`${process.env.REACT_APP_REQUEST_URL}/api/mypostings-job-delete/${job.id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json', // İsteğin içeriğinin JSON olduğunu belirtiyoruz
                
            },
            body: JSON.stringify({ owner_id:job.owner_id }),
            // İsteğin gövdesi boş, çünkü DELETE isteği genellikle veri içermez
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok',response.message);
                }
                return response.json(); // Yanıtı JSON olarak ayrıştırabilirsiniz (gerekirse)
            })
            .then(data => {
                setJobDeleteDataFlag(false);
                console.log('Silme işlemi başarılı:', data.message);
            })
            .catch(error => {
                console.error('Hata oluştu:', error);
            });
    }

    function deleteDriver(driver) {
        setDriverDeleteDataFlag(true);
        // Fetch ile DELETE isteği yapma
        fetch(`${process.env.REACT_APP_REQUEST_URL}/api/mypostings-driver-delete/${driver.id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json', // İsteğin içeriğinin JSON olduğunu belirtiyoruz
                
            },
            body: JSON.stringify({ owner_id:driver.owner_id }),
            // İsteğin gövdesi boş, çünkü DELETE isteği genellikle veri içermez
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok',response.message);
                }
                return response.json(); // Yanıtı JSON olarak ayrıştırabilirsiniz (gerekirse)
            })
            .then(data => {
                setDriverDeleteDataFlag(false);
                console.log('Silme işlemi başarılı:', data.message);
            })
            .catch(error => {
                console.error('Hata oluştu:', error);
            });
    }

    return (
        <div>
            <div style={{ justifyContent: 'center', alignContent: 'center', display: 'flex', flexDirection: 'row' }}>
                <div className="flex align-items-center">
                    <RadioButton inputId="ingredient1" name="jobs" value="jobs" onChange={(e) => { setTypeFlag(true); setIngredient('jobs') }} checked={ingredient === 'jobs'} />
                </div>
                <label style={{ marginLeft: 10 }} htmlFor="ingredient1" className="ml-2">Yüklerim</label>
                <div style={{ marginLeft: 10 }} className="flex align-items-center">
                    <RadioButton inputId="ingredient2" name="drivers" value="drivers" onChange={(e) => { setTypeFlag(false); setIngredient('drivers'); }} checked={ingredient === 'drivers'} />
                </div>
                <label style={{ marginLeft: 10 }} htmlFor="ingredient2" className="ml-2">Sürücülerim</label>
            </div>
            {typeFlag ? <div>
                {jobs.length > 0 && <div className="jobs-container">
                    <div>

                        {isEditMode ? (
                            <div style={{ width: 1500 }}>
                                <JobEdit job={jobEditData} isEditMode={isEditMode} setIsEditMode={setIsEditMode} />
                            </div>
                        ) : (
                            <div>
                                <div className="jobs-header">
                                    <div>Şirket</div>
                                    <div>Tür</div>
                                    <div>Lokasyon</div>
                                    <div>Hedef</div>
                                    <div>Mesafe</div>
                                    <div>Fiyat</div>
                                    <div>Ağırlık</div>
                                    <div>Hacim</div>
                                    <div>Teslim Tarihi</div>
                                    <div>Aciliyet</div>
                                    <div></div>
                                </div>
                                {filteredJobs.map((job, index) => (
                                    <div className="jobs-row" key={index}>
                                        <div>{job.company}</div>
                                        <div>{job.type}</div>
                                        <div>{job.location}</div>
                                        <div>{job.destination}</div>
                                        <div>{job.distance}</div>
                                        <div>{job.payment}</div>
                                        <div>{job.weight}</div>
                                        <div>{job.volume}</div>
                                        <div>{new Date(job.delivery_date).toLocaleDateString()}</div>
                                        <div>{job.urgency}</div>
                                        <div>
                                            <button onClick={() => editJob(job)} style={{ fontSize: 10 }}>Düzenle</button>
                                            <button onClick={() => deleteJob(job)} style={{ backgroundColor: 'red', fontSize: 10 }}>Sil</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                        <div className="card">
                            <Paginator first={jobFirst} rows={rows} totalRecords={totalJobsCount} onPageChange={onPageChange} />
                        </div>
                    </div>
                </div>}
            </div>
                : <div>
                    {drivers.length > 0 && <div className="drivers-container">
                        <div>
                            {isEditMode2 ? (<div>
                                <div style={{ width: 1500 }}>
                                    <DriverEdit driver={driverEditData} setIsEditMode2={setIsEditMode2} />
                                </div>
                            </div>) : (<div>
                                <div className="drivers-header">
                                    {/* Sütun başlıkları */}
                                    <div>Konum</div>
                                    <div>İsim</div>
                                    <div>Soyisim</div>
                                    <div>E-posta</div>
                                    <div>Plaka Numarası</div>
                                    <div>Ehliyet Türü</div>
                                    <div>Araç Türü</div>
                                    <div>Araç Markası</div>
                                    <div>Araç Modeli</div>
                                    <div>Araç Yılı</div>
                                    <div></div>
                                </div>
                                {filteredDrivers.map((driver, index) => (
                                    <div className="drivers-row" key={index}>
                                        <div>{driver.location}</div>
                                        <div>{driver.name}</div>
                                        <div>{driver.surname}</div>
                                        <div>{driver.email}</div>
                                        <div>{driver.plate_number}</div>
                                        <div>{driver.license_type}</div>
                                        <div>{driver.vehicle_type}</div>
                                        <div>{driver.vehicle_brand}</div>
                                        <div>{driver.vehicle_model}</div>
                                        <div>{driver.vehicle_year}</div>
                                        <div>
                                            <button onClick={() => editDriver(driver)} style={{ fontSize: 10 }}>Düzenle</button>
                                            <button onClick={() => deleteDriver(driver)} style={{ backgroundColor: 'red', fontSize: 10 }}>Sil</button>
                                        </div>
                                    </div>
                                ))}
                                <Paginator first={driverFirst} rows={rows} totalRecords={totalDriversCount} onPageChange={onPageChange2} />
                            </div>)}

                        </div>

                    </div>}
                </div>
            }

        </div>
    )
}
export default MyPostings;