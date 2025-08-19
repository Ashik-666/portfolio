import React, { useEffect, useRef } from 'react'
import nodejs from '../../assets/images/nodejs.png'
import react from '../../assets/images/react.png'
import mongodb from '../../assets/images/mongodb.png'
import js from '../../assets/images/js.png'
import github from '../../assets/images/github.png'
import express from '../../assets/images/express.png'
import postman from '../../assets/images/postman.png'
import './skills.css'

function Skills() {
  const skillsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('appear');
          }
        });
      },
      { threshold: 0.3 }
    );

    const skillCards = document.querySelectorAll('.skills-card');
    skillCards.forEach(card => {
      observer.observe(card);
    });

    return () => {
      skillCards.forEach(card => {
        observer.unobserve(card);
      });
    };
  }, []);

  const skills = [
    { img: nodejs, name: "Node.js" },
    { img: react, name: "React" },
    { img: mongodb, name: "MongoDB" },
    { img: js, name: "JavaScript" },
    { img: github, name: "GitHub" },
    { img: express, name: "Express" },
    { img: postman, name: "Postman" }
  ];

  return (
    <div className="skills-page" id='Skills' ref={skillsRef}>
      <div className="skills-heading">
        <h1>Skills</h1>
        <div className="skills-underline"></div>
      </div>
      <div className="skills-columns">
        {skills.map((skill, index) => (
          <div className="skills-card" key={index} style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="skills-card-inner">
              <img src={skill.img} alt={skill.name} className='skills-img' />
              <p className="skill-name">{skill.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Skills