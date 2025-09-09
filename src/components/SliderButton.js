import React from 'react';
import './../styles/SliderButton.css';

const SliderButton = ({ isChecked, onChange }) => {
    return (
        <label className="switch">
            <input 
                type="checkbox" 
                checked={isChecked}
                onChange={onChange}
            />
            <span className="slider"></span>
        </label>
    );
};

export default SliderButton;
