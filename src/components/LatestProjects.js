import React from 'react';
import './LatestProjects.css';

const projects = [
  {
    title: 'Nxt Trendz',
    image: '/images/nxt-trendz.png',
    description: 'E-commerce Website | Browse Products, Add to Cart, Exclusive Items',
    link: 'https://monisnxttrendz.ccbp.tech/',
  },
  {
    title: 'Nxt Watch',
    image: '/images/nxt-watch.png',
    description: 'Video Streaming App | Trending, Saved Videos, Gaming Section',
    link: 'https://moninxtwatch.ccbp.tech/',
  },
  {
    title: 'Food Munch',
    image: '/images/food-munch.png',
    description: 'Restaurant Website | Browse Menu Items and Explore Dishes',
    link: 'https://moni24foodmunch.ccbp.tech/',
  },
  {
    title: 'Nxt Jobs',
    image: '/images/nxt-jobs.png',
    description: 'Job Portal Clone | Job Listings, Filters, Job Description View',
    link: 'https://monijobbyapp.ccbp.tech/login',
  },
];

const LatestProjects = () => {
  return (
    <section className="projects-section" id="projects">
      <h2 className="section-heading"><span>LATEST PROJECTS</span><br />Bringing Ideas to Life</h2>
      <p className="section-subtitle">
        Explore my latest projects where I turned concepts into user-friendly platforms with seamless experiences.
      </p>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.image} alt={`${project.title} Screenshot`} className="project-image" />
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
              View Live
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LatestProjects;
