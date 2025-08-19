import React, { useState } from 'react'
import './contact.css'
import github from '../../assets/images/github.png'
import linkedin from '../../assets/images/linkedin.png'
import whatsapp from '../../assets/images/whatsapp.png'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic here
    console.log(formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="contact-page" id="contact">
      <div className="contact-container">
        <div className="contact-heading">
          <h1>Contact</h1>
          <div className="heading-underline"></div>
        </div>
        
        <div className="contact-content">
          <div className="contact-info">
            <h2>Get In Touch</h2>
            <p>Feel free to reach out to me for any questions or opportunities.</p>
            
            <div className="contact-method">
              <i className="fas fa-envelope"></i>
              <span>psashik26@gmail.com</span>
            </div>
            
            <div className="contact-method">
              <i className="fas fa-phone"></i>
              <span>+91 7356426882</span>
            </div>
            
            <div className="contact-method">
              <i className="fas fa-map-marker-alt"></i>
              <span>Kottayam, Kerala</span>
            </div>
            
            <div className="social-links">
              <a href="https://github.com/Ashik-666" target='_blank' className="social-icon">
                <img src={github} alt="GitHub" className='icons'/>
              </a>
              <a href="https://www.linkedin.com/in/ashik-ps-3923a5357" target='_blank'  className="social-icon">
                <img src={linkedin} alt="LinkedIn" className='icons'/>
              </a>
              <a href="https://wa.me/7356426882" target='_blank' className="social-icon">
                <img src={whatsapp} alt="WhatsApp" className='icons'/>
              </a>
            </div>
          </div>
          
          <div className="contact-form">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact