import React, { useState } from 'react'; // useState hook'unu ekleyin
import Modal from 'react-modal';
import './../styles/ContactUs.css';

Modal.setAppElement('#root');

const ContactModal = ({ isOpen, onClose }) => {
    
    const [modalIsOpen, setModalIsOpen] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        // Formdan alınan bilgiler
        const name = event.target.elements[0].value;
        const email = event.target.elements[1].value;
        const phone = event.target.elements[2].value;
        const message = event.target.elements[3].value;

        
        fetch(`${process.env.REACT_APP_REQUEST_URL}/api/send-email`, {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json',
            },
            body: JSON.stringify({
            name: name,
            email: email,
            phone: phone,
            message: message,
            }),
        });

       
        setModalIsOpen(false);
        if(onClose) onClose();  // onClose fonksiyonunun var olduğundan emin olalım
    };

    return (
        <div>
            <Modal
                isOpen={isOpen}
                onRequestClose={onClose}
                contentLabel="Contact Form"
                className="Modal"
            >
                <h2 className="modal-title">İletişim</h2>
                <form onSubmit={handleSubmit} className="modal-form">
                    <input type="text" placeholder="İsminiz" required className="form-input" />
                    <input type="email" placeholder="Mailiniz" required className="form-input" />
                    <input type="tel" placeholder="Telefon numaranız" required className="form-input" />
                    <textarea placeholder="Nasıl yardımcı olabilirz?" required className="form-textarea"></textarea>
                    <button type="submit" className="form-button">Gönder</button>
                </form>
            </Modal>
        </div>
    );
}

export default ContactModal;
