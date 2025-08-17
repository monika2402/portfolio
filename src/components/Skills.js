import React from 'react';
import './Skills.css';

import htmlIcon from './icons/html.png';
import cssIcon from './icons/css.jpg';
import bootstrapIcon from './icons/bootstrap.png';
import jsIcon from './icons/javascript.jpg';
import mysqlIcon from './icons/mysql.png';
import reactIcon from './icons/react.png';
import nodeIcon from './icons/node.jpg';
import pythonIcon from './icons/python.jpg';
import gitIcon from './icons/git.png';
import dsaIcon from './icons/dsa.png';
import cppIcon from './icons/cpp.png';

const skills = [
  { name: 'HTML', icon: htmlIcon },
  { name: 'CSS', icon: cssIcon },
  { name: 'Bootstraps', icon: bootstrapIcon },
  { name: 'JavaScript', icon: jsIcon },
  { name: 'My SQL', icon: mysqlIcon },
  { name: 'React', icon: reactIcon },
  { name: 'NodeJS', icon: nodeIcon },
  { name: 'Python', icon: pythonIcon },
  { name: 'Git', icon: gitIcon },
  { name: 'DSA', icon: dsaIcon },
  { name: 'C++', icon: cppIcon },
];

const Skills = () => {
  return (
    <div className="skills-section">
      <h2 className="skills-title">
        SKILLS 
      </h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            <img src={skill.icon} alt={skill.name} className="skill-icon" />
            <span className="skill-name">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
