import React from 'react';

const UserForm = ({userInfo, setUserInfo,setIsEditing,handleSubmit }) => {

    return (
        <form onSubmit={handleSubmit}>

            <img src={userInfo.profile_image} style={{ width: '100px', height: '100px' }} />
            <label>Profile Image:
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

            <button type="submit">Kaydet</button>
            <button type="button" onClick={() => setIsEditing(false)}>Vazgeç</button>
        </form>
    );
}

export default UserForm;