'use client';

import React, { useState, useEffect } from 'react';
import Navbar from './components/navbar';
import Hero from './components/hero';
import Features from './components/features';
import Pricing from './components/pricing';
import Footer from './components/footer';
import AIChatWidget from './components/ai-chat-widget';

export default function LandingPage() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [activeSection, setActiveSection] = useState('home');
  const [navOpen, setNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('marketsathi-theme');
    if (saved) {
      setTheme(saved as 'light' | 'dark');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }
    document.documentElement.classList.toggle('light', theme === 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('marketsathi-theme', next);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#7b2cbf]/20 rounded-full blur-[120px] animate-float" />
        <div className="absolute top-1/3 right-1/6 w-[600px] h-[600px] bg-[#00d4ff]/20 rounded-full blur-[120px] animate-float" style={{ animationDelay: '-2s' }} />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-[#7b2cbf]/15 rounded-full blur-[96px] animate-float" style={{ animationDelay: '-4s' }} />
      </div>

      <Navbar theme={theme} toggleTheme={toggleTheme} navOpen={navOpen} setNavOpen={setNavOpen} isScrolled={isScrolled} activeSection={activeSection} setActiveSection={setActiveSection} />

      <Hero />
      <Features />
      <Pricing />
      <Footer />

      <AIChatWidget open={chatOpen} setOpen={setChatOpen} />
    </div>
  );
}
