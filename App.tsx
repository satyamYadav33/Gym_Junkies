import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandLogos from './components/BrandLogos';
import Features from './components/Features';
import Services from './components/Services';
import Classes from './components/Classes';
import Experience from './components/Experience';
import Trainers from './components/Trainers';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import AiTrainerModal from './components/AiTrainerModal';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-lime-400 selection:text-black">
      <Navbar />
      <Hero />
      <BrandLogos />
      <Features />
      <Services />
      <Classes />
      <Experience />
      <Trainers />
      <Testimonials />
      <Footer />
      <AiTrainerModal />
    </div>
  );
};

export default App;