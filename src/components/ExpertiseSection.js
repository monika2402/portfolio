import React from 'react';
import './ExpertiseSection.css';

const expertiseItems = [
  {
    title: "Web Development",
    number: "01",
    description:
      "Building custom websites from scratch using HTML, CSS, and JavaScript. I create fast, secure, and scalable web solutions tailored to your business needs.",
  },
  {
    title: "Responsive Design",
    number: "02",
    description:
      "Creating websites that look and function perfectly on all devices – from desktop to mobile. Ensuring optimal user experience regardless of screen size.",
  },
  {
    title: "Dynamic Web Applications",
    number: "03",
    description:
      "Developing interactive and data-driven web applications that offer real-time features and user-centric design for modern business needs.",
  },
];

const ExpertiseSection = () => {
  return (
    <section className="expertise-section">
      <h3 className="section-subtitle">My Expertise</h3>
      <h1 className="section-title">Crafting Digital Experiences That Matter</h1>
      <p className="section-description">
        I specialize in building modern, responsive websites and web applications
        that deliver seamless user experiences across all devices.
      </p>

      <div className="expertise-content">
        {/* Left: Cards */}
        <div className="card-container">
          {expertiseItems.map((item, index) => (
            <div key={index} className="expertise-card">
              <h2 className="card-title">
                <span>{item.number}. </span>{item.title}
              </h2>
              <p className="card-description">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Right: Image */}
        <div className="image-container">
          <img src="/coding.jpg" alt="Coding Illustration" className="expertise-image" />
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
