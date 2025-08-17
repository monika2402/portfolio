import React from 'react';
import './Experience.css';

const Experience = () => {
  return (
    <div className="experience-section">
      <div className="experience-content">
        <div className="experience-image">
          <img src='/coding-img2.jpg' alt="Developer working" className='experience-image' />
        </div>
        <div className="experience-text">
          <h2 className="section-title">
            EXPERIENCE  
          </h2>

          <div className="experience-cards">
            <div className="experience-item">
              <p className="experience-tag">Experience</p>
              <h3 className="company">Yashik Yadav & Co</h3>
              <p className="role">Full Stack Developer Intern</p>
              <p className="meta">May 21, 2025 – July 21, 2025 (Remote) | ₹5000/month</p>
              <ul className="description">
                <li>Worked on Saaro Health, a doctor appointment web app</li>
                <li>Developed appointment booking, doctor profiles, and patient registration</li>
                <li>Collaborated with frontend and backend teams on scalable web apps</li>
                <li>Integrated APIs, databases, and server-side logic</li>
                <li>Built responsive UIs using modern frameworks</li>
                <li>Debugged and optimized code for performance</li>
                <li>Participated in daily stand-ups and sprint reviews</li>
              </ul>
            </div>

            <div className="experience-item">
              <p className="experience-tag">Experience</p>
              <h3 className="company">Edubot Technologies</h3>
              <p className="role">Frontend Developer Intern</p>
              <p className="meta">February 2025 – May 2025 (Offline)</p>
              <ul className="description">
                <li>Developed student profile pages & dashboards using React and Tailwind CSS</li>
                <li>Built support ticket interfaces & issue list views</li>
                <li>Worked closely with backend and design teams</li>
                <li>Ensured responsive, accessible, and user-friendly layouts</li>
                <li>Contributed to real-world deployments in a fast-paced environment</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
