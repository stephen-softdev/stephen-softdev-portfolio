import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Hi, I'm <strong>Stephen Raj</strong>, a passionate <strong>Full Stack Web Developer</strong> and <strong>Digital Marketing Expert</strong>. 
              My mission is to help businesses grow by building high-performing websites and implementing strategic marketing campaigns.
            </p>
            <p>
              With expertise in both technical development and digital growth strategies, I bridge the gap between code and customer acquisition. 
              Whether it's crafting a sleek user interface or optimizing a meta ads campaign, I focus on delivering results that matter.
            </p>
            <div className="about-highlights">
              <div className="highlight-item">
                <span>5+</span>
                <p>Projects Completed</p>
              </div>
              <div className="highlight-item">
                <span>100%</span>
                <p>Client Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
