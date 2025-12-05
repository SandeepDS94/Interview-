import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

const Contactus = () => {
    const [formData, setFormData] = useState({
        name: '',
        description: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Sending...');
        try {
            await axios.post('http://localhost:5000/api/contact', formData);
            setStatus('Message sent successfully!');
            setFormData({ name: '', description: '' });
        } catch (error) {
            console.error("Error sending message:", error);
            setStatus('Failed to send message. Please try again.');
        }
    };

    return (
        <div className="contact-container">
            <h1 className="contact-title">Contact Us</h1>
            <p className="contact-subtitle">We'd love to hear from you! Send us your feedback or questions.</p>

            <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Your Name"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        placeholder="Describe your problem or feedback..."
                        rows="5"
                    ></textarea>
                </div>
                <button type="submit" className="submit-btn">Send Message</button>
                {status && <p className={`status-message ${status.includes('Failed') ? 'error' : 'success'}`}>{status}</p>}
            </form>
        </div>
    );
};

export default Contactus;
