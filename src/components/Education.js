import React from 'react';
import './Education.css';

const educationData = [
  {
    title: 'NxtWave (CCBP)',
    duration: '2023–2026',
    description:
      'Currently enhancing my skills in Full Stack Development via CCBP 4.0 Intensive Program, building industry-ready projects and solving real-world coding challenges.',
  },
  {
    title: 'Bachelor of Technology – CSE',
    duration: '2023–2026',
    description:
      'Pursued B.Tech in Computer Science and Engineering, gaining knowledge in web development, database systems, and software engineering principles.',
  },
  {
    title: 'Govt Polytechnic',
    duration: '2020–2023',
    description:
      'Completed Diploma in Engineering, with hands-on experience in core technical subjects and applied programming.',
  },
  {
    title: 'Sarada Public School',
    duration: '2010–2020',
    description:
      'Built a strong academic foundation with active participation in co-curricular activities and a focus on excellence.',
  },
];

const Education = () => {
  return (
    <section className="education-section">
      <h2 className="section-title">Education</h2>
      <div className="education-grid">
        {educationData.map((edu, index) => (
          <div className="education-card" key={index}>
            <h3>{edu.title}</h3>
            <strong>{edu.duration}</strong>
            <p>{edu.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
