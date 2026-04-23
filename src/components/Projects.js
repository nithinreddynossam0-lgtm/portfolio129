import React from 'react';

function Projects() {
  return (
    <div className="section-card">
      <h2>Featured Projects</h2>

      <div className="project-card">
        <h3>Human Uncertainty Classification</h3>
        <p>A Deep Neural Networks Project done to deeply predict human annotator disagreement by learning probability distributions over CIFAR-10 classes</p>
        <a
          href="https://github.com/nithinreddynossam0-lgtm/DNN_Project"
          target="_blank"
          rel="noreferrer"
        >
          View Project
        </a>
      </div>

      <div className="project-card">
        <h3>event management platform</h3>
        <p>Built an event management system using Node.js, Express, TypeScript, MySQL (Sequelize), JWT, and Nodemailer</p>
        <a
          href="https://github.com/nithinreddynossam0-lgtm/event-management-api"
          target="_blank"
          rel="noreferrer"
        >
          View Project
        </a>
      </div>
    </div>
  );
}

export default Projects;