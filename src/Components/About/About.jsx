import React, { useEffect, useRef } from 'react';
import './about.css';

function About() {
  const aboutRef = useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
          }
        });
      },
      { threshold: 0.2 }
    );
    
    const sections = document.querySelectorAll('.about-section');
    sections.forEach(section => {
      observer.observe(section);
    });
    
    return () => {
      sections.forEach(section => {
        observer.unobserve(section);
      });
    };
  }, []);
  
  return (
    <div className='about-page' id='about' ref={aboutRef}>
      <div className="about-container">
        <div className="about-heading about-section">
          <h1>About</h1>
          <div className="heading-underline"></div>
        </div>
        
        <div className="about-content-container">
          <div className="about-left about-section">
            <div className="about-highlight-box">
              <div className="highlight-icon">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <div className="highlight-content">
                <h3>Education</h3>
                <p>Diploma in Computer Engineering</p>
              </div>
            </div>
            
            <div className="about-highlight-box">
              <div className="highlight-icon">
                <i className="fas fa-code"></i>
              </div>
              <div className="highlight-content">
                <h3>Specialization</h3>
                <p>MERN Stack Development</p>
              </div>
            </div>
            
            <div className="about-highlight-box">
              <div className="highlight-icon">
                <i className="fas fa-lightbulb"></i>
              </div>
              <div className="highlight-content">
                <h3>Focus</h3>
                <p>Innovation & Problem Solving</p>
              </div>
            </div>
          </div>
          
          <div className="about-right about-section">
            <p>
              <span className="greeting">Hello</span>, I'm <span className="name">Ashik P S</span>. I recently completed my 
              <span className="highlight"> Diploma in Computer Engineering</span>, and I have also successfully completed a 6-month 
              <span className="highlight"> MERN Stack development</span> course.
            </p>
            
            <p>
              I am eager to kick-start my career in the tech industry. As a fresher, I bring a fresh perspective, a strong academic foundation,
              and a passion for learning and innovation.
            </p>
            
            <p>
              My journey in computer engineering has equipped me with both theoretical knowledge and practical experience through projects and coursework.
              I thrive in environments that challenge me to think critically and solve problems creatively. I am continuously exploring new technologies and
              looking for opportunities to contribute to exciting projects and grow professionally.
            </p>
            
            <div className="skill-tags">
              <span className="skill-tag">JavaScript</span>
              <span className="skill-tag">React</span>
              <span className="skill-tag">Node.js</span>
              <span className="skill-tag">MongoDB</span>
              <span className="skill-tag">Express</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;