import React, { useState } from 'react';
import icon from './Photos/icon.png';
import movieIcon from './Photos/iconmovieorbit.png';
import FadeContent from './FadeContent .jsx';

const Project = () => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(null);

  const projects = [
    {
      name: 'WalkAura',
      smallInfo: 'A Seamless Walking Companion App',
      explanation:
        "WalkAura is a modern application crafted to redefine the daily walking experience with innovation and ease. Built to prioritize user convenience, it offers real-time tracking that keeps users informed of their progress at every step. The app integrates personalized insights to help users achieve their fitness goals effectively. Motivational challenges and gamified elements are at the core of WalkAura, fostering a sense of accomplishment and excitement. Its sleek and responsive design ensures compatibility across various devices, making it accessible to everyone. The project embodies a perfect balance of creativity and technical precision, showcasing a dedication to excellence. WalkAura isn't just an app; it's a companion for a healthier, more fulfilling lifestyle.",
      icon: icon,
      liveLink: 'https://walkaura.vercel.app/',
      githubLink: 'https://github.com/Jayasuryasuryajaya/WalkAura_ProjectCode',
    },
    {
      name: 'MovieHub',
      smallInfo: 'Movie Database with TMDb API',
      explanation:
        "MovieHub is a movie browsing platform powered by the TMDb API, providing users with an extensive library of movies, their details, and ratings. The platform features a modern and responsive user interface designed for smooth navigation. Users can search for movies, view trending content, and get detailed information about their favorite films. The project showcases the integration of RESTful APIs and dynamic data rendering using React, highlighting the developer's proficiency in front-end development and API consumption.",
      icon: movieIcon,
      liveLink: 'https://movieorbit.vercel.app/',
      githubLink: 'https://github.com/Jayasuryasuryajaya/MovieOrbit',
    },
  ];

  return (
    <FadeContent blur={true} duration={1500} easing="ease-out" initialOpacity={0}>
      <section className="section">
        <div className="container">
          <div className="text-center">
            <p className="eyebrow">My recent work</p>
            <h2 className="section-title fs-1">Projects</h2>
          </div>

          <div className="row g-4">
            {projects.map((project, index) => (
              <div className="col-12 col-lg-6" key={index}>
                <div className="card-elegant p-4 h-100 d-flex flex-column">
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <img src={project.icon} alt={project.name} width="42" height="42" className="rounded" />
                    <h3 className="fw-bold mb-0">{project.name}</h3>
                  </div>
                  <p className="text-muted-theme fw-semibold mb-2">{project.smallInfo}</p>

                  {activeProjectIndex === index && (
                    <p className="lh-lg">{project.explanation}</p>
                  )}

                  <div className="d-flex flex-wrap gap-2 mt-auto pt-3">
                    <button className="btn-theme" onClick={() => window.open(project.liveLink)}>
                      Live Demo
                    </button>
                    <button className="btn-outline-theme" onClick={() => window.open(project.githubLink)}>
                      GitHub <span className="bi bi-github"></span>
                    </button>
                    <button
                      className="btn-outline-theme"
                      onClick={() => setActiveProjectIndex(activeProjectIndex === index ? null : index)}
                    >
                      {activeProjectIndex === index ? 'Less Info' : 'More Info'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </FadeContent>
  );
};

export default Project;
