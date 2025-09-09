
import React, { useState, useEffect,useContext } from 'react';
import { classNames } from 'primereact/utils';
import { FilterMatchMode, FilterOperator } from 'primereact/api';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { MultiSelect } from 'primereact/multiselect';
import { Tag } from 'primereact/tag';
import { TriStateCheckbox } from 'primereact/tristatecheckbox';
import { Link } from 'react-router-dom';
import './../styles/Jobs.css';
import MapRouteComponent from './../components/MapRouteComponent'
import UserContext from './../utils/UserContext';

export default function BasicFilterDemo() {
    const [customers, setCustomers] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [selectedRowData, setSelectedRowData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [globalFilterValue, setGlobalFilterValue] = useState('');
    const [isMapLoading, setIsMapLoading] = useState(true);
    const [isLogged,setIsLogged] = useState(false)
    const { user } = useContext(UserContext);
    useEffect(() => {
        if (user) {
                setIsLogged(true)
        }
    }, [user]);
    const onShowModal = (rowData) => {
        setSelectedRowData(rowData);
        setShowModal(true);
        const timeoutId = setTimeout(() => {
            setIsMapLoading(false);
        }, 3200); // 3-second delay
    };

    const onHideModal = () => {
        setSelectedRowData(null);
        setShowModal(false);
    };

    const [filters, setFilters] = useState({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    });

    const onGlobalFilterChange = (e) => {
        const value = e.target.value;
        let _filters = { ...filters };

        _filters['global'].value = value;

        setFilters(_filters);
        setGlobalFilterValue(value);
    };

    const renderHeader = () => {
        return (
            <div style={{ justifyContent: 'center', display: 'flex', flexDirection: 'row', marginTop: 10, marginBottom: 10 }} className="flex justify-content-end">
                <div>
                    <span className="p-input-icon-left">
                        <i className="pi pi-search" />
                        <InputText value={globalFilterValue} onChange={onGlobalFilterChange} placeholder="Aramak istediğiniz kelime" />
                    </span>

                </div>
                <div style={{ marginLeft: 10 }}>
                    <Link to="/JobAdd">
                        <button>İlan Paylaş</button>
                    </Link>
                </div>
            </div>
        );
    };

    const header = renderHeader();

    useEffect(() => {
       
        fetch(`${process.env.REACT_APP_REQUEST_URL}/api/jobs-get`)
            .then(response => response.json())
            .then(data => {
                console.log("data", data)
                setCustomers(data);
                setLoading(false);
            })
            .catch(error => console.error('Error:', error));
    }, []);









    return (
        <div className="card">
           {isLogged ? (<div> {showModal ? (
                <div>
                    <span
                        style={{ backgroundColor: 'yellow', cursor: 'pointer' }}
                        onClick={() => {
                            onHideModal(); // Modal'ı gizleme işlemi
                            window.location.reload(); // Sayfayı yenileme işlemi
                        }}
                    >
                        Geri Dön
                    </span>
                    {isMapLoading &&
                        <div className="modal-overlay">
                            <div className="modal-content">
                                <p>Rota hesaplanıyor...</p>
                                <p>Lütfen bekleyiniz...</p>
                            </div>
                        </div>}
                    <MapRouteComponent
                        rowData={selectedRowData}
                    />
                </div>
            ) : (
                <DataTable value={customers}
                    tableClassName='jobs-container'
                    style={{ marginTop: 20 }}
                    paginator rows={10}
                    dataKey="id"
                    filters={filters}
                    filterDisplay="row"
                    loading={loading}
                    globalFilterFields={[
                        'company',
                        'type',
                        'location',
                        'destination'
                        , 'distance'
                        , 'payment'
                        , 'weight'
                        , 'volume'
                        , 'urgency'
                        , 'delivery_date']} header={header} emptyMessage="Yük Bulunamadı.">

                    <Column field="company" header="Şirket" style={{ minWidth: '8rem' }} />
                    <Column field="type" header="Tür" style={{ minWidth: '8rem' }} />
                    <Column field="location" header="Lokasyon" style={{ minWidth: '12rem' }} />
                    <Column field="destination" header="Hedef" style={{ minWidth: '12rem' }} />
                    <Column
                        field="owner_id"
                        header="Yol Tarifi"
                        style={{ minWidth: '4rem' }}
                        body={(rowData) => (
                            <div>
                                <button style={{ backgroundColor: 'gray' }} onClick={() => onShowModal(rowData)}>Yol Tarifi</button>
                            </div>
                        )}
                    />
                    <Column field="distance" header="Mesafe" style={{ minWidth: '8rem' }} />
                    <Column field="payment" header="Fiyat" style={{ minWidth: '6rem' }} />
                    <Column field="weight" header="Ağırlık" style={{ minWidth: '6rem' }} />
                    <Column field="volume" header="Hacim" style={{ minWidth: '6rem' }} />
                    <Column field="delivery_date" header="Teslim Tarihi" style={{ minWidth: '8rem' }} />
                    <Column field="urgency" header="Aciliyet" style={{ minWidth: '6rem' }} />
                    <Column
                        field="owner_id"
                        header="İletişim"
                        style={{ minWidth: '4rem' }}
                        body={(rowData) => (
                            <Link to={`/UserProfile/${rowData.owner_id}`}>
                                <button>İletişim</button>
                            </Link>
                        )}
                    />
                </DataTable>
            )}</div>)
            :(
            <div style={{justifyContent:'center',alignContent:'center',display:'flex',color:'red'}}>
                <p>İlanları görmek için giriş yapmalısınız...</p>
            </div>)}
        </div>
    );
}
