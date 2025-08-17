import React from 'react';
import './ContactSection.css';
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaGithub, FaInstagram, FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa';

const ContactSection = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="connect-box">
          <p className="hello-text">HELLO GUY'S</p>
          <h2 className="connect-title">Let's Connect</h2>
          <h3 className="connect-subtitle">Reach Out Anytime</h3>
          <p className="connect-message">
            Have a project in mind or just want to say hello?<br />
            Feel free to drop a message through any of my socials or email me directly.
          </p>
          <a href="/Monika_Resume_2025-04-01.pdf" download className="resume-button">Download Resume</a>
        </div>

        <div className="links-box">
          <h3 className="section-heading">Quick Links</h3>
          <ul className="quick-links">
            <li>Home</li>
            <li>About</li>
            <li>Education</li>
            <li>Experience</li>
            <li>Project</li>
            <li>Certifications</li>
          </ul>
          <p className="email-label">Email:</p>
          <p className="email-text">monikareddyjeeru@gmail.com</p>
        </div>

        <div className="details-box">
          <h3 className="section-heading">Contact</h3>
          <p><FaEnvelope className="icon" /> monikareddyjeeru@gmail.com</p>
          <p><FaMapMarkerAlt className="icon" /> Visakhapatnam, Andhra Pradesh</p>
          <p><FaPhone className="icon" /> +91 8179158649</p>
          <div className="social-icons">
            <a href="https://github.com/monika2402" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            <a href="https://www.linkedin.com/in/monikajeeru/" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
