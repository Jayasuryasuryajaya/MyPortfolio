import React from 'react'
import AboutMe from './Photos/AboutMe.png'
import Aboutme2 from './Photos/Aboutme02.png';
import FadeContent from './FadeContent ';
import { Link } from 'react-scroll';
import PROFILE from './profile';

const About = () => {
  return (
    <FadeContent blur={true} duration={1500} easing="ease-out" initialOpacity={0}>
      <section className="section">
        <div className="container">
          <div className="text-center">
            <p className="eyebrow">Get to know me</p>
            <h2 className="section-title fs-1">About Me</h2>
          </div>

          <div className="row g-4 align-items-center">
            <div className="col-12 col-lg-7">
              <div className="card-elegant p-4 p-md-5 h-100">
                {PROFILE.about.map((paragraph, index) => (
                  <p className="lh-lg fw-semibold" key={index}>{paragraph}</p>
                ))}
                <p className="fw-bold mb-1">
                  <span className="bi bi-envelope me-2"></span>
                  Mail : <a href={`mailto:${PROFILE.email}`} style={{ color: 'var(--secondary-color)' }}>{PROFILE.email}</a>
                </p>
                <p className="fw-bold">
                  <span className="bi bi-telephone me-2"></span>
                  Contact Number : 7200877947
                </p>
                <div>
                  <Link to='contact' smooth={true} duration={500} offset={-70} className="btn-theme">
                    Get In Touch
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-5">
              <div className="d-flex flex-column gap-3 align-items-center">
                <img src={AboutMe} alt="About me" className="rounded img-fluid card-elegant p-2" width="300" />
                <img src={Aboutme2} alt="Some moments" className="rounded img-fluid card-elegant p-2" width="300" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </FadeContent>
  )
}

export default About
