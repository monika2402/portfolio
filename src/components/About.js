import './About.css';
import { FaLaptopCode, FaFileAlt, FaMobileAlt, FaSyncAlt } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-top">
        <div className="card">
          <FaLaptopCode className="icon" />
          <h3>Web Design</h3>
          <p>40 projects</p>
        </div>
        <div className="card">
          <FaFileAlt className="icon" />
          <h3>Static Website</h3>
          <p>15 projects</p>
        </div>
        <div className="card">
          <FaMobileAlt className="icon" />
          <h3>Responsive</h3>
          <p>12 projects</p>
        </div>
        <div className="card">
          <FaSyncAlt className="icon" />
          <h3>Dynamic</h3>
          <p>23 projects</p>
        </div>
      </div>

      <div className="about-bottom">
        <div className="experience-card">
          <h1>6</h1>
          <div>
            <h3>Months of Experience</h3>
            <p>
              Web Development and providing expertise in building static, responsive,
              and dynamic websites using modern design principles and latest web
              technologies.
            </p>
          </div>
        </div>

        <div className="stats">
          <div className="stat-box"><h2>10+</h2><p>Certifications</p></div>
          <div className="stat-box"><h2>8K+</h2><p>Problems solved</p></div>
          <div className="stat-box"><h2>40K+</h2><p>Minutes spent</p></div>
          <div className="stat-box"><h2>600K+</h2><p>Bytes of code</p></div>
        </div>
      </div>
    </section>
  );
};

export default About;
