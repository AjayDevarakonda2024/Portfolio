
import React, { useEffect, useState } from 'react';
import './Home.css';

const Home = () => {


const roles = [
  'React Developer',
  'Frontend Developer',
  'Indie Game Developer',
  'Unity Developer'
];

const [roleIndex, setRoleIndex] = useState(0);
const [displayText, setDisplayText] = useState('');
const [deleting, setDeleting] = useState(false);

useEffect(() => {
  const currentRole = roles[roleIndex];

  const speed = deleting ? 45 : 100;

  const timer = setTimeout(() => {
    if (!deleting) {
      setDisplayText(currentRole.substring(0, displayText.length + 1));

      if (displayText.length === currentRole.length) {
        setTimeout(() => setDeleting(true), 1200);
      }
    } else {
      setDisplayText(currentRole.substring(0, displayText.length - 1));

      if (displayText.length === 0) {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }
  }, speed);

  return () => clearTimeout(timer);
}, [displayText, deleting, roleIndex]);


  return (
    <section className="home" id="home">

      <div className="hero-grid">

        {/* Main introduction */}
        <div className="hero-card">
          <div className="availability">
            <span className="status-dot"></span>
            OPEN TO NEW OPPORTUNITIES
          </div>

          <h1>Ajay Devarakonda</h1>

          <p className="hero-role">
            I'm a <span>{displayText}</span>
            <span className="typing-cursor">|</span>
          </p>

          <p className="hero-description">
            I build interactive web experiences and
            create indie games using Unity.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View my work
            </a>

            <a href="#about" className="secondary-btn">
              About me
            </a>
          </div>
        </div>

        {/* Initials card */}
        <div className="side-column">

          <div className="profile-card">
            <div className="profile-text">
              <h2>AD</h2>
              <p>AJAY DEVARAKONDA</p>
            </div>
            
            <img src="/ProfileImage.png" alt="Profile" width={200} height={200} className="profile-image" />
          </div>

          {/* Social links */}
          <div className="social-card">
            <p className="social-heading">FIND ME</p>

            <div className="social-icons">
              <a href="https://www.linkedin.com/in/ajay-devarakonda/" target="_blank" rel="noreferrer">
                in
              </a>

              <a href="https://github.com/AjayDevarakonda2024" target="_blank" rel="noreferrer">
                GH
              </a>

              <a href="mailto:ajaydevarakonda150@gmail.com" target="_blank" rel="noreferrer">
                ✉
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Home;
