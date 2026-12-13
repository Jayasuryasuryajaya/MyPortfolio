import React from "react";
import { toast } from "react-toastify";
import { Link } from 'react-scroll';
import './PortfolioCSS/Home.css';
import resume from './resume.pdf';

// One place to tune scrolling: speed and the offset for the sticky navbar height
const SCROLL = { spy: true, smooth: true, duration: 500, offset: -70 };

const TABS = [
  { label: 'Home', section: 'home' },
  { label: 'Skills', section: 'skills' },
  { label: 'Projects', section: 'projects' },
  { label: 'Experience', section: 'experience' },
  { label: 'About', section: 'about' },
  { label: 'Contact', section: 'contact' },
];

const RootNav = () => {
  const DownloadmyCV = () => {
    toast.success('Thanks for Downloading My Resume!', { position: 'top-center' });
  };

  return (
    <nav
      className="navbar navbar-expand-md navbar-light navbar-elegant position-sticky top-0"
      style={{ zIndex: 1000 }}
    >
      <div className="container">
        <Link className="navbar-brand fw-bold p-1" to="home" {...SCROLL}>
          My<span className="text-muted-theme">Portfolio</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className="collapse navbar-collapse justify-content-end align-items-center"
          id="navbarNav"
        >
          <ul className="navbar-nav align-items-md-center">
            {TABS.map((tab) => (
              <li className="nav-item text-center" key={tab.section}>
                <Link
                  className="nav-link"
                  activeClass="active"
                  to={tab.section}
                  {...SCROLL}
                  data-bs-toggle="collapse"
                  data-bs-target="#navbarNav"
                >
                  {tab.label}
                </Link>
              </li>
            ))}
            <li className="nav-item text-center ms-md-2 p-1">
              <a href={resume} download='MyResume' className="text-decoration-none">
                <button
                  className="btn-outline-theme"
                  style={{ padding: '0.35rem 1.1rem' }}
                  data-bs-toggle="collapse"
                  data-bs-target="#navbarNav"
                  onClick={DownloadmyCV}
                >
                  Download CV
                </button>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default RootNav;
