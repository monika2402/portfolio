import './Hero.css';
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from 'react-icons/fa';
import { SiLeetcode, SiCodechef } from 'react-icons/si';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-left">
        <h3>HELLO I'M</h3>
        <h1>Monika</h1>
        <p>
          I'M A <span className="highlight">WEB DEVELOPER</span>
        </p>
        <button className="btn">View Portfolio →</button>
      </div>

      {/* <div className="hero-center">
        <img src="/my-photo.png" alt="Monika" className="hero-img" />
      </div> */}

      <div className="hero-right">
        <h4>About Me</h4>
        <p>
          I'm a <span className="highlight">Web developer</span> specializing in
          building scalable, high-<span className="highlight">performance</span> web
          applications with seamless <span className="highlight">user</span> experiences.
        </p>
        <h5>Find me on</h5>
        <div className="social-icons">
          <a href="https://github.com/monika2402" target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/monikajeeru/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://leetcode.com/u/monika_2402/" target="_blank" rel="noopener noreferrer">
            <SiLeetcode />
          </a>
          <a href="https://www.codechef.com/users/monika_2402" target="_blank" rel="noopener noreferrer">
            <SiCodechef />
          </a>
          <a href="https://www.instagram.com/monika_2_4_0_2/" target="_blank" rel="noopener noreferrer">
            <FaInstagram />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
