import React, { useEffect, useState } from 'react';
import './banner.css';
import instagram from '../../assets/images/instagram.png'
import linkedin from '../../assets/images/linkedin.png'
import github from '../../assets/images/github.png'
import whatsapp from '../../assets/images/whatsapp.png'
import ashik from '../../assets/images/ashik.jpeg'

function Banner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showSocialIcons, setShowSocialIcons] = useState(true);
  
  
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('Projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    setIsVisible(true);
    
    // Particle animation setup
    const particleContainer = document.querySelector('.particle-container');
    if (particleContainer) {
      for (let i = 0; i < 50; i++) {
        createParticle(particleContainer);
      }
    }
    
    // Add scroll event listener to hide social icons when scrolling away from banner
    const handleScroll = () => {
      const bannerHeight = document.querySelector('.banner-page').offsetHeight;
      const scrollPosition = window.scrollY;
      
      if (scrollPosition > bannerHeight - 100) {
        setShowSocialIcons(false);
      } else {
        setShowSocialIcons(true);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    // Clean up event listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  const createParticle = (container) => {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Random position and size
    const size = Math.random() * 5 + 1;
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    const delay = Math.random() * 5;
    const duration = Math.random() * 10 + 10;
    
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${posX}%`;
    particle.style.top = `${posY}%`;
    particle.style.animationDelay = `${delay}s`;
    particle.style.animationDuration = `${duration}s`;
    
    container.appendChild(particle);
  };
  
  // Function to handle scroll
  const scrollToNextSection = () => {
    const nextSection = document.getElementById('about') || document.querySelector('section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };


  return (
    <div className="banner-page" id='home'>
      <div className="particle-container"></div>
      <div className="gradient-overlay"></div>
      <div className="banner-overlay">
        <div className={`banner-content ${isVisible ? 'visible' : ''}`}>
          <h1 className="name">I'M <span className="Name-color"> ASHIK P S</span></h1>
          <h2 className="title">Mern Stack Developer</h2>
          
          <p className="tagline">Crafting beautiful digital experiences</p>
          
          <div className="cta-buttons">
            <button className="cta-button primary" onClick={scrollToProjects}>View Projects</button>
            <button className="cta-button secondary" onClick={scrollToContact} >Contact </button>
          </div>
          
          <div className="scroll-indicator" onClick={scrollToNextSection}>
            <span>Scroll Down</span>
            <i className="fas fa-chevron-down"></i>
          </div>
         
          
        </div>
         <div className='banner-photo'>
            <img src= {ashik} alt="" />
          </div>
      </div>

      {/* Social Icons - Will be hidden when scrolling away from banner */}
      {showSocialIcons && (
        <div className="social-icons-vertical">
          <a href="https://www.instagram.com/_e.ren__/" target='_blank' className="social-icon-vertical"><i className="fab fa-facebook-f"><img src={instagram} alt="" className='icons'/></i></a>
          <a href="https://www.linkedin.com/in/ashik-ps-3923a5357" target='_blank' className="social-icon-vertical"><i className="fab fa-linkedin-in"><img src={linkedin} alt="" className='icons'/></i></a>
          <a href="https://github.com/Ashik-666" target='_blank' className="social-icon-vertical"><i className="fab fa-github"><img src={github} alt=""  className='icons'/></i></a>
          <a href="https://wa.me/7356426882" target='_blank' className="social-icon-vertical"><i className="fab fa-whatsapp"><img src={whatsapp} alt="" className='icons'/></i></a>
        </div>
      )}
    </div>
  );
}

export default Banner;