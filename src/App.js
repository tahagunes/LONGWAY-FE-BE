import './App.css';
import Login from './Pages/Login';
import Register from './Pages/Register';
import Home from './Pages/Home';
import Jobs from './Pages/Jobs';
import Drivers from './Pages/Drivers';
import Account from './Pages/Account';
import JobAdd from './Pages/JobAdd';
import DriverAdd from './Pages/DriverAdd';
import UserProfile from './Pages/UserProfile';
import Postings from './Pages/Postings';
import UserContext from './utils/UserContext';
import ContactUs from './components/ContactUs';
import Header from './components/Header';
import Footer from './components/Footer';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import PasswordResetForm from './components/PasswordResetForm';
import { AlertProvider } from './utils/AlertContext';
import { MantineProvider } from '@mantine/core';

function App() {
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const [user, setUser] = useState(null);

    const handleOpenContactModal = () => {
        setIsContactModalOpen(true);
    };

    useEffect(() => {
        const storedUser = localStorage.getItem('loggedInUser');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    return (
        <MantineProvider withGlobalStyles withNormalizeCSS>
            <AlertProvider>
                <UserContext.Provider value={{ user, setUser }}>
                    <Router>
                        <div>
                            <Header />
                            <Routes>
                                <Route
                                    path="/reset-password/:uid"
                                    element={
                                        <div className="center-container">
                                            <PasswordResetForm />
                                        </div>
                                    }
                                />
                                <Route path="/Login" element={<Login />} />
                                <Route path="/Register" element={<Register />} />
                                <Route path="/Home" element={<Home />} />
                                <Route path="/Jobs" element={<Jobs />} />
                                <Route path="/Drivers" element={<Drivers />} />
                                <Route path="/Postings" element={<Postings />} />
                                <Route path="/Account" element={<Account />} />
                                <Route path="/JobAdd" element={<JobAdd />} />
                                <Route path="/DriverAdd" element={<DriverAdd />} />
                                <Route path="/UserProfile/:ownerId" element={<UserProfile />} />
                                <Route path="/" element={<Navigate to="/Home" />} />
                            </Routes>
                            <Footer onContactClick={handleOpenContactModal} />
                            <ContactUs isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
                        </div>
                    </Router>
                </UserContext.Provider>
            </AlertProvider>
        </MantineProvider>
    );
}

export default App;
