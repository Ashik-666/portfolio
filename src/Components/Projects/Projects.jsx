import React, { useEffect } from 'react';
import './projects.css';

function Projects() {
  // Animation logic for project cards
  useEffect(() => {
    const cards = document.querySelectorAll('.project-card');
    
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('appear');
        }
      });
    }, observerOptions);
    
    cards.forEach(card => {
      observer.observe(card);
    });
    
    return () => {
      cards.forEach(card => {
        observer.unobserve(card);
      });
    };
  }, []);

  // Project data
  const projects = [
    {
      id: 1,
      title: "Recipe To Table - E-Commerce Platform",
      description: "An e-commerce web application where users can browse recipes, purchase cooking guides, and manage their orders. Built with the MERN stack, it includes user authentication, cart management, order placement, and shipping address collection, providing a seamless shopping experience with a secure backend and responsive UI.",
      technologies: ["React", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/yourusername/ecommerce-platform",
      demo: "https://ecommerce-demo.yourdomain.com",
      image: "/images/project1.jpg"
    },
    {
      id: 2,
      title: "Table Booking Web Application",
      description: "A responsive MERN stack platform that allows users to reserve, modify, and cancel restaurant table bookings in real-time. Features include JWT-based authentication, role-based admin controls, reservation management APIs, and a clean, user-friendly UI for seamless booking experiences.",
      technologies: ["React", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/yourusername/task-manager",
      demo: "https://taskmanager.yourdomain.com",
      image: "/images/project2.jpg"
    }
  ];

  return (
    <div className="projects-page" id='Projects'>
      <div className="projects-container">
        <div className="projects-heading">
          <h1>Projects</h1>
          <div className="projects-underline"></div>
        </div>
        
        <div className="projects-grid">
          {projects.map(project => (
            <div className="project-card" key={project.id}>
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                {/* <div className="project-links">
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-github"></i>
                  </a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <i className="fas fa-external-link-alt"></i>
                  </a>
                </div> */}
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech, index) => (
                    <span key={index}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Projects