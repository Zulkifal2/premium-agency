import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Process from '../components/Process';
import WhyChooseUs from '../components/WhyChooseUs';
import Portfolio from '../components/Portfolio';
import Team from '../components/Team';
import Testimonials from '../components/Testimonials';
import Blog from '../components/Blog';
import FinalCTA from '../components/FinalCTA';

const LandingPage = () => {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Process />
      <WhyChooseUs />
      <Portfolio />
      <Team />
      <Testimonials />
      <Blog />
      <FinalCTA />
    </main>
  );
};

export default LandingPage;
