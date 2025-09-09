import React from 'react';
import './../styles/Home.css';
import { useAlert } from '../utils/AlertContext';
import homeBackground from './../assets/home-background.jpg'
const Home = () => {
  const { showAlert } = useAlert(); // useAlert hook'u ile showAlert fonksiyonunu alın

  return (
    <div className="home-container">
     <img src={homeBackground} />
    </div>
  );
};

export default Home;
