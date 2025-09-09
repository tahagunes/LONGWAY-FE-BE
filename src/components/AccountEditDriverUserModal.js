import React from 'react';

const DriverForm = ({userInfo, setUserInfo, setIsEditing,handleSubmit }) => {
    return (
        <form onSubmit={handleSubmit}>
            {/* Örnek olarak sadece 'name' alanını gösterdim. Diğer alanları da ekleyebilirsiniz. */}
            <img src={userInfo.profile_image} style={{ width: '100px', height: '100px' }} />
            <label>Profil Resmi:
                <input
                    type="file"
                    name="profile_image"
                    accept="image/*" // Sadece resim dosyalarını kabul edin
                    onChange={e => setUserInfo({ ...userInfo, profile_image: e.target.files[0] })} // Resim değişikliğini işleyen bir fonksiyon
                />
            </label>
            <label>
                İsim:
                <input type="text" value={userInfo.name} onChange={e => setUserInfo({ ...userInfo, name: e.target.value })} />
            </label>
            <label>
                Soyad:
                <input type="text" value={userInfo.surname} onChange={e => setUserInfo({ ...userInfo, surname: e.target.value })} />
            </label>
            <label>
                Telefon Numarası:
                <input type="text" value={userInfo.phone} onChange={e => setUserInfo({ ...userInfo, phone: e.target.value })} />
            </label>
            <label>
                Adres:
                <input type="text" value={userInfo.address} onChange={e => setUserInfo({ ...userInfo, address: e.target.value })} />
            </label>
            <label>
                Ehliyet Tipi:
                <input type="text" value={userInfo.license_type} onChange={e => setUserInfo({ ...userInfo, license_type: e.target.value })} />
            </label>
            <label>
                Plaka Numarası:
                <input type="text" value={userInfo.plate_number} onChange={e => setUserInfo({ ...userInfo, plate_number: e.target.value })} />
            </label>
            <label>
                Araç Tipi:
                <input type="text" value={userInfo.vehicle_type} onChange={e => setUserInfo({ ...userInfo, vehicle_type: e.target.value })} />
            </label>
            <label>
                Araç Markası:
                <input type="text" value={userInfo.vehicle_brand} onChange={e => setUserInfo({ ...userInfo, vehicle_brand: e.target.value })} />
            </label>
            <label>
                Araç Modeli:
                <input type="text" value={userInfo.vehicle_model} onChange={e => setUserInfo({ ...userInfo, vehicle_model: e.target.value })} />
            </label>
            <label>
                Araç Yılı:
                <input type="text" value={userInfo.vehicle_year} onChange={e => setUserInfo({ ...userInfo, vehicle_year: e.target.value })} />
            </label>
            <button type="submit">Kaydet</button>
            <button type="button" onClick={() => setIsEditing(false)}>Vazgeç</button>
        </form>
    );
}

export default DriverForm;