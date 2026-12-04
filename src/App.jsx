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
import PortfolioV5 from './versions/v5/PortfolioV5';
import PortfolioV6 from './versions/v6/PortfolioV6';
import PortfolioV7 from './versions/v7/PortfolioV7';
import PortfolioV8 from './versions/v8/PortfolioV8';
import './App.css';

const ALLOWED_ROUTES = new Set(['/v2', '/v3', '/v4', '/v5', '/v6', '/v7', '/v8']);

const normalizePath = (pathname) => {
  const cleaned = pathname.replace(/\/+$/, '').toLowerCase();
  return ALLOWED_ROUTES.has(cleaned) ? cleaned : '/';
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

  if (route === '/v5') {
    return <PortfolioV5 />;
  }

  if (route === '/v6') {
    return <PortfolioV6 />;
  }

  if (route === '/v7') {
    return <PortfolioV7 />;
  }

  if (route === '/v8') {
    return <PortfolioV8 />;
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
