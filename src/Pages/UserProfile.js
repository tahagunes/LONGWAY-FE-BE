import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './../styles/UserProfile.css'
const UserProfile = () => {
  const { ownerId } = useParams();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_REQUEST_URL}/api/getUserInfo/${ownerId}`)
      .then(response => response.json())
      .then(data => {
        setUserData(data.data);
      });
  }, [ownerId]);

  return (
    <div>
      {userData ? (
         <div className="userprofile-container">
         <h1 className='userprofile-h1'>Profil Bilgileri</h1>
         <img
         className='userprofile-img' 
           src={userData.profile_image} 
           alt="Profil Resmi"
         />
         <p className='userprofile-p'>Ad: {userData.name}</p>
         <p className='userprofile-p'>Soyad: {userData.surname}</p>
         <p className='userprofile-p'>Telefon: {userData.phone}</p>
   
         {userData.userType === 'driver' && (
           <>
             <p className='userprofile-p'>Ehliyet Tipi: {userData.license_type}</p>
           </>
         )}
       </div>
      ) : (
        <p>Bu kullanıcıya ait bilgiler yüklenemiyor.</p>
      )}
    </div>
  );
};

export default UserProfile;
