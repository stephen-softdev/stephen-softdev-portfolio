import React from 'react';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-content">
                    <div className="footer-logo">
                        <h3>Stephen <span>SoftDev</span></h3>
                    </div>
                    <div className="social-links">
                        <a href="https://github.com/stephen-softdev" target="_blank" rel="noopener noreferrer">GitHub</a>
                        <a href="https://www.linkedin.com/in/stephen-stofdev/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                        <a href="https://www.instagram.com/ste_webdev/" target="_blank" rel="noopener noreferrer">Instagram</a>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {currentYear} StephenSoftDev. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
