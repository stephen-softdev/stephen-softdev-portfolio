import React from 'react';
import './Projects.css';

const projectsData = [
  {
    title: 'Flower Shop',
    description: 'A beautiful and functional e-commerce platform for a flower shop, featuring a modern design and smooth user experience.',
    link: 'https://flower-shop-nu-one.vercel.app/',
    type: 'E-commerce'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <h2 className="section-title text-center">My Projects</h2>
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-preview">
                <iframe 
                  src={project.link} 
                  title={project.title}
                  className="project-iframe"
                  loading="lazy"
                ></iframe>
              </div>
              <div className="project-info">
                <span className="project-type">{project.type}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-actions">
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                    View Project <span>→</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
