import React from 'react';
import './CertificatesSection.css';

const certificates = [
  {
    title: 'Build Your Own Static Website',
    image: '/images/static-website.png',
    link: 'https://certificates.ccbp.in/academy/static-website?id=CZPJKHGMEP',
  },
  {
    title: 'Build Your Own Responsive Website',
    image: '/images/responsive-website.png',
    link: 'https://certificates.ccbp.in/academy/build-your-own-responsive-website?id=VTRFEQMQFP',
  },
  {
    title: 'Introduction to Databases',
    image: '/images/databases.png',
    link: 'https://certificates.ccbp.in/academy/introduction-to-databases?id=SZXAGKERAK',
  },
  {
    title: 'Programming Foundations with Python',
    image: '/images/python.png',
    link: 'https://certificates.ccbp.in/academy/programming-foundations-with-python?id=UFAZKRZFEQ',
  },
  {
    title: 'Build Your Own Dynamic Web Application',
    image: '/images/dynamic-webapp.png',
    link: 'https://certificates.ccbp.in/academy/dynamic-web-application?id=YQCRVUCULL',
  },
  {
    title: 'JavaScript Essentials',
    image: '/images/javascript-essentials.png',
    link: 'https://certificates.ccbp.in/academy/javascript-essentials?id=ACNPNNNJNK',
  },
  {
    title: 'Developer Foundations',
    image: '/images/git-certificate.png',
    link: 'https://certificates.ccbp.in/academy/developer-foundations?id=BDBZAYFQPJ',
  },
  {
    title: 'Node.js',
    image: '/images/nodejs-certificate.png',
    link: 'https://certificates.ccbp.in/academy/node-js?id=VQZXRJCPOK',
  },
  {
    title: 'React Js',
    image: '/images/react.png',
    link: 'https://certificates.ccbp.in/academy/react-js?id=JIRWOYHHQO',
  },
];


const CertificatesSection = () => {
  return (
    <section id="certificates" className="certificates-section">
      <p className="certificates-subtitle">CERTIFICATIONS</p>
      <h2 className="certificates-heading">Showcasing My Achievements</h2>
      <p className="certificates-description">
        These credentials demonstrate my ability to build static and dynamic websites, write clean code using JavaScript and Python, manage data with SQL, and handle version control with Git. I've also developed responsive layouts using CSS Flexbox and built backend services using Node.js — all of which contribute to my full-stack development capabilities.
      </p>

      <div className="certificates-grid">
        {certificates.map((cert, index) => (
          <div className="certificate-card" key={index}>
            <img src={cert.image} alt={cert.title} className="certificate-image" />
            <h3 className="certificate-title">{cert.title}</h3>
            <a href={cert.link} className="certificate-view">View &gt;</a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CertificatesSection;
