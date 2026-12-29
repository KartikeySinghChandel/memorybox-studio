import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ambientScore } from './audio/ambientScore';
import { Preloader } from './components/Preloader';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { WeddingsPage } from './pages/WeddingsPage';
import { PreWeddingPage } from './pages/PreWeddingPage';
import { AboutPage } from './pages/AboutPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { ContactPage } from './pages/ContactPage';
import { ClientLoginPage } from './pages/ClientLoginPage';

gsap.registerPlugin(ScrollTrigger);

function ScrollManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}

export default function App() {
  const [entered, setEntered] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  const handleEnter = (withSound: boolean) => {
    setEntered(true);
    if (withSound) {
      ambientScore.playLandingChime();
      const started = ambientScore.start();
      setSoundOn(started);
    }
  };

  const toggleSound = () => {
    const playing = ambientScore.toggle();
    setSoundOn(playing);
  };

  return (
    <BrowserRouter>
      {!entered && <Preloader onEnter={handleEnter} />}
      <ScrollManager />
      <Layout soundOn={soundOn} onToggleSound={toggleSound}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/weddings" element={<WeddingsPage />} />
          <Route path="/pre-wedding" element={<PreWeddingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/client-login" element={<ClientLoginPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
