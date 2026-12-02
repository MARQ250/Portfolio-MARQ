import { useCallback, useEffect, useState } from 'react';
import type { LightboxItem, NavSectionId } from './data/portfolioData';
import { Header } from './components/Header';
import { HeroPresentation } from './components/HeroPresentation';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('presentacion');
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);
  const [contactHighlight, setContactHighlight] = useState(0);

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const viewportH = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // If near the very bottom of the page, highlight Contacto
      if (scrollY + viewportH >= docHeight - 120) {
        setActiveSection('contacto');
        return;
      }

      const headerOffset = 140;
      const contactEl = document.getElementById('contacto');
      const serviciosEl = document.getElementById('servicios');

      if (contactEl && contactEl.getBoundingClientRect().top <= headerOffset + 120) {
        setActiveSection('contacto');
      } else if (serviciosEl && serviciosEl.getBoundingClientRect().top <= headerOffset + 80) {
        setActiveSection('servicios');
      } else {
        setActiveSection('presentacion');
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  const scrollToSection = useCallback((section: NavSectionId) => {
    setActiveSection(section);
    const el = document.getElementById(section);
    if (!el) return;

    const headerHeight = 76;
    const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: 'smooth',
    });

    if (section === 'contacto') {
      window.setTimeout(() => {
        setContactHighlight((prev) => prev + 1);
      }, 380);
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#EFEADC] text-[#111111]">
      <Header activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-1">
        <HeroPresentation onOpenLightbox={setLightboxItem} />
        <ServicesSection
          onOpenLightbox={setLightboxItem}
          onGoToContact={() => scrollToSection('contacto')}
        />
        <ContactSection highlightTrigger={contactHighlight} />
      </main>

      <Footer onScrollTop={() => scrollToSection('presentacion')} />
      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
