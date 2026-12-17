
import React from 'react';
import {useState, useEffect} from 'react';
import './PortfolioSections.css';
import GameSlider from '../GameScreenSlider/GameSlider';

const skills = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'React.js',
  'React Native',
  'Node.js',
  'Unity',
  'C#',
  'Git'
];

const projects = [
  {
    number: '01',
    title: 'YouTube Clone',
    category: 'React Development',
    image: '/projects/YouTubeClone.png',
    description:
      'A YouTube-inspired application built with React, Redux and API integration. Includes video browsing, categories and video playback.',
    tech: ['React', 'Redux', 'Axios'],
    link: 'https://you-tube-clone-kappa.vercel.app/'
  },
  {
    number: '02',
    title: 'SaiMilk ',
    category: 'React Development',
    image: '/projects/SaiMilk.png',
    description:
      'A Milk supplier application built with React.',
    tech: ['React', 'Axios', 'CSS'],
    link: 'https://sai-milk.vercel.app/#home'
  },
  {
    number: '03',
    title: "Ravi's Love Story",
    category: 'Indie Game Development',
    description:
      'An emotional horror-romance mystery game developed in Unity. Explore a mysterious island and uncover the story of lost souls.',
    screenshots: [
        '/gameScreenShots/ScreenShot1.png',
        '/gameScreenShots/ScreenShot2.png',
        '/gameScreenShots/ScreenShot3.png',
        '/gameScreenShots/ScreenShot4.png',
        '/gameScreenShots/ScreenShot5.png',
    ],
    tech: ['Unity', 'C#', 'Blender'],
    link: 'https://www.instagram.com/__mentalgames__?dmpr=eml5Y3huYzlyMmE5'
  }
];

const PortfolioSections = () => {

    useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    const elements = document.querySelectorAll('.portfolio-section');

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="portfolio-sections">

      {/* ABOUT */}
      <section id="about" className="portfolio-section">
        <p className="section-label">01 / INTRODUCTION</p>
        <h2>About <span>Me.</span></h2>

        <div className="about-card">
          <p>
            Hello! I'm Ajay Devarakonda, a developer interested
            in building interactive digital experiences.
          </p>
          <p>
            I enjoy working with React and React Native to
            develop applications, and Unity to bring creative
            game ideas to life.
          </p>
          <p>
            I love learning new technologies, solving problems
            and turning ideas into real projects.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="portfolio-section">
        <p className="section-label">02 / WHAT I WORK WITH</p>
        <h2>My <span>Skills.</span></h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={skill}>
              <span>0{index + 1}</span>
              <h3>{skill}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="portfolio-section">
        <p className="section-label">03 / MY BACKGROUND</p>
        <h2>Educa<span>tion.</span></h2>

        <div className="timeline-card">
          <div className="timeline-dot"></div>
          <div>
            <p className="timeline-date">2021 - 2025</p>
            <h3>Computer Science Engineer</h3>
            <p className="muted">
              B.Tech Graduate
            </p>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="portfolio-section">
        <p className="section-label">04 / MY JOURNEY</p>
        <h2>Experi<span>ence.</span></h2>

        <div className="experience-card">
          <span className="experience-tag">PERSONAL DEVELOPMENT</span>
          <h3>Independent Developer</h3>
          <p>
            Building personal projects across web development,
            mobile applications and indie game development.
            Continuously exploring new tools and technologies
            through hands-on development.
          </p>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="portfolio-section">
        <p className="section-label">05 / SELECTED WORK</p>
        <h2>My <span>Projects.</span></h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span>{project.number}</span>
                <span className="project-category">
                  {project.category}
                </span>
              </div>

             {project.screenshots ? (
  <GameSlider images={project.screenshots} />
) : project.image ? (
  <div className="project-image">
    <img src={project.image} alt={project.title} />
  </div>
) : null}

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech-stack">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <a href={project.link} className="project-link">
                Explore project <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* RESUME */}
      <section id="resume" className="portfolio-section resume-section">
        <p className="section-label">06 / MY RESUME</p>
        <h2>Let's look at my <span>Resume.</span></h2>

        <p className="resume-description">
          Interested in my background and skills?
          Take a look at my resume.
        </p>

        <a
          href="/CVAjayDevarakondaIT.pdf"
          download
          className="primary-btn"
        >
          Download Resume ↓
        </a>
      </section>

    </main>
  );
};

export default PortfolioSections;
