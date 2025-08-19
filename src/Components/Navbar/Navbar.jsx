import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import './navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
      
      // Update active link based on scroll position
      const sections = ['home', 'about', 'Skills'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveLink(currentSection);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);
  
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  
  const closeMenu = () => {
    setMenuOpen(false);
  };
  
  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <h1 className="logo">
          <span className="logo-text">A</span>shik
          <span className="logo-dot"></span>
        </h1>
        
        <div className={`menu-toggle ${menuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
        
        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          {['home', 'about', 'Skills'].map((item) => (
            <Link 
              key={item}
              to={item} 
              smooth={true} 
              duration={500} 
              offset={-70}
              className={`nav-link ${activeLink === item ? 'active' : ''}`}
              onClick={closeMenu}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
              <span className="link-hover-effect"></span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;