import React from 'react';
import NavBar from './components/NavBar/NavBar';
import HeroSection from './components/HeroSection/HeroSection';
import SectionTwo from './components/SectionTwo/SectionTwo';
import AboutUsSection from './components/AboutUsSection/AboutUsSection';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div>
      <NavBar />
      <HeroSection />
      <SectionTwo />
      <AboutUsSection />
      <Footer />
    </div>
  );
}

export default App;
