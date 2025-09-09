
import React, { useState, useEffect, useContext } from 'react';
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
import UserContext from './../utils/UserContext';

export default function BasicFilterDemo() {
    const { user } = useContext(UserContext);
    const [isLogged, setIsLogged] = useState(false)
    useEffect(() => {
        if (user) {
                setIsLogged(true)
        }
    }, [user]);
    const [customers, setCustomers] = useState(null);

    useEffect(() => {
        fetch(`${process.env.REACT_APP_REQUEST_URL}/api/drivers-get`)
            .then(response => response.json())
            .then(data => {
                console.log("data", data)
                setCustomers(data);
                setLoading(false);
            })
            .catch(error => console.error('Error:', error));
    }, []);
    const [filters, setFilters] = useState({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    });
    const [loading, setLoading] = useState(true);
    const [globalFilterValue, setGlobalFilterValue] = useState('');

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
                    <Link to="/DriverAdd">
                        <button>İlan Paylaş</button>
                    </Link>
                </div>
            </div>
        );
    };

    const header = renderHeader();

    return (
        <div className="card">

            {isLogged ? (<div><DataTable value={customers}

                tableClassName='jobs-container'
                style={{ marginTop: 20 }}
                paginator rows={10}
                dataKey="id"
                filters={filters}
                filterDisplay="row"
                loading={loading}
                globalFilterFields={[
                    'name',
                    'plate_number',
                    'location',
                    'license_type'
                    , 'vehicle_type'
                    , 'vehicle_brand'
                    , 'vehicle_model'
                    , 'vehicle_year'
                ]} header={header} emptyMessage="Sürücü Bulunamadı.">

                <Column field="location" header="Lokasyon" style={{ minWidth: '8rem' }} />
                <Column field="name" header="İsim" style={{ minWidth: '8rem' }} />
                <Column field="plate_number" header="Plaka Numarası" style={{ minWidth: '8rem' }} />
                <Column field="license_type" header="Ehliyet Türü" style={{ minWidth: '8rem' }} />
                <Column field="vehicle_type" header="Araç Türü" style={{ minWidth: '8rem' }} />
                <Column field="vehicle_brand" header="Araç Markası" style={{ minWidth: '8rem' }} />
                <Column field="vehicle_model" header="Araç Modeli" style={{ minWidth: '8rem' }} />
                <Column field="vehicle_year" header="Araç Yılı" style={{ minWidth: '8rem' }} />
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
            </DataTable></div>) : (
            <div style={{ justifyContent: 'center', alignContent: 'center', display: 'flex', color: 'red' }}>
                <p>İlanları görmek için giriş yapmalısınız...</p>
            </div>)}

        </div>
    );
}
