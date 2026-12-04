import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Background from './components/Background';
import PortfolioV2 from './versions/v2/PortfolioV2';
import PortfolioV3 from './versions/v3/PortfolioV3';
import PortfolioV4 from './versions/v4/PortfolioV4';
import './App.css';

const normalizePath = (pathname) => {
  const cleaned = pathname.replace(/\/+$/, '').toLowerCase();
  if (cleaned === '/v2' || cleaned === '/v3' || cleaned === '/v4') return cleaned;
  return '/';
};

function App() {
  const [route, setRoute] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  if (route === '/v2') {
    return <PortfolioV2 />;
  }

  if (route === '/v3') {
    return <PortfolioV3 />;
  }

  if (route === '/v4') {
    return <PortfolioV4 />;
  }

  return (
    <div className="app">
      <Background />
      <Navbar />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
