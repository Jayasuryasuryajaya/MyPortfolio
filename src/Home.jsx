import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { ToastContainer } from "react-toastify";
import { Element } from 'react-scroll';
import FrontPage from './FrontPage.jsx';
import RootNav from './RootNav.jsx';
import Name from './Name.jsx';
import Skills from './Skills.jsx';
import Project from './Project.jsx';
import Experience from './Experience.jsx';
import About from './About.jsx';
import Contact from './Contact.jsx';

// One-page site: every section renders here, the navbar scrolls between them
const Home = () => {
  return (
    <div className="fonts">
      <ToastContainer theme='dark' />
      <FrontPage />
      <RootNav />
      <main>
        <Element name="home"><Name /></Element>
        <Element name="skills"><Skills /></Element>
        <Element name="projects"><Project /></Element>
        <Element name="experience"><Experience /></Element>
        <Element name="about"><About /></Element>
        <Element name="contact"><Contact /></Element>
      </main>
    </div>
  );
};

export default Home;
