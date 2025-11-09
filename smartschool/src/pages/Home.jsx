import React from 'react';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Features from '../components/Features.jsx';
import ModulesPreview from '../components/ModulesPreview.jsx';
import Roles from '../components/Roles.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Contact from '../components/Contact.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Features />
      <ModulesPreview />
      <Roles />
      <Testimonials />
      <Contact />
    </>
  );
}
