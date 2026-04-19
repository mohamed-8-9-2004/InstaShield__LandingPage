"use client";

import { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import { useLanguage } from '@/i18n';
import {
  Navbar,
  HeroSection,
  FeaturesSection,
  DeepDiveSections,
  HowItWorksSection,
  SecuritySection,
  CTASection,
  NewsletterSection,
  SectionDivider,
  ScrollToTop,
} from '@/components';

function HomeContent() {
  const { isRTL } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>('');

  const [showScrollTop, setShowScrollTop] = useState(false);

  // Initialize AOS and Scroll/Intersection Listeners
  useEffect(() => {
    AOS.init({ duration: 800, once: false, mirror: true });

    // Intersection Observer for Active Section
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          if (id) setActiveSection(id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => observer.observe(section));

    // Scroll Listener for "Back to Top" button
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div 
      dir={isRTL ? 'rtl' : 'ltr'} 
      className={`min-h-screen transition-all duration-300 ${isRTL ? 'font-arabic' : 'font-sans'}`}
    >
      <Navbar activeSection={activeSection} />
      <HeroSection />
      <FeaturesSection />
      <SectionDivider />
      <HowItWorksSection />
      <SectionDivider />
      <DeepDiveSections />
      <SecuritySection />
      <SectionDivider />
      <CTASection />
      <SectionDivider />
      <NewsletterSection />
      <ScrollToTop show={showScrollTop} />
    </div>
  );
}

export default function Home() {
  return (
      <HomeContent />
  );
}