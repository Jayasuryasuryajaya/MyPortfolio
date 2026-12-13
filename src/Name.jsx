import React from 'react';
import Surya2 from './Photos/Surya2.jpg';
import FadeContent from './FadeContent ';
import './PortfolioCSS/Name.css';
import { Link } from 'react-scroll';
import PROFILE from './profile';

const SOCIALS = [
  { icon: 'bi-linkedin', url: 'https://www.linkedin.com/in/jayasurya7200?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app' },
  { icon: 'bi-github', url: 'https://github.com/Jayasuryasuryajaya' },
  { icon: 'bi-whatsapp', url: 'https://wa.me/7200877947' },
  { icon: 'bi-instagram', url: 'https://www.instagram.com/suryaa19._?igsh=MWU2eHdhbDFzdDQxbQ==' },
  { icon: 'bi-envelope', url: `mailto:${PROFILE.email}` },
];

const Name = () => {
  return (
    <FadeContent blur={true} duration={1500} easing="ease-out" initialOpacity={0}>
      <section className="hero">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-12 col-md-7 order-2 order-md-1 hero-text">
              <p className="eyebrow">{PROFILE.role} · {PROFILE.experienceYears} Years Experience</p>
              <h1 className="display-4">Hi, I'm {PROFILE.name}</h1>
              <p className="lead text-muted-theme mt-3 lh-lg">
                {PROFILE.tagline}
              </p>
              <div className="hero-cta d-flex flex-wrap gap-3 mt-4">
                <Link to='contact' smooth={true} duration={500} offset={-70} className="btn-theme">
                  Contact Me
                </Link>
                <Link to='projects' smooth={true} duration={500} offset={-70} className="btn-outline-theme">
                  View Projects
                </Link>
              </div>
              <div className="socialLinks d-flex flex-wrap gap-3 mt-4">
                {SOCIALS.map((s) => (
                  <span
                    key={s.icon}
                    className={`social-icon bi ${s.icon}`}
                    onClick={() => { window.open(s.url) }}
                  ></span>
                ))}
              </div>
            </div>
            <div className="col-12 col-md-5 order-1 order-md-2 text-center">
              <img src={Surya2} alt="Jaya Surya" className="hero-img" />
            </div>
          </div>
        </div>
      </section>
    </FadeContent>
  );
};

export default Name;
