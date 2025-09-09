import React, { createContext, useContext } from 'react';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const AlertContext = createContext();
const MySwal = withReactContent(Swal);

export const useAlert = () => useContext(AlertContext);

export const AlertProvider = ({ children }) => {
    const showAlert = (options) => {
        MySwal.fire(options);
    };

    return (
        <AlertContext.Provider value={{ showAlert }}>
            {children}
        </AlertContext.Provider>
    );
};
