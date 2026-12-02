import React from 'react';
import type { NavSectionId } from '../data/portfolioData';

interface HeaderProps {
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'presentacion', label: 'Presentacion' },
  { id: 'servicios', label: 'Servicios y Proyectos' },
  { id: 'contacto', label: 'Contacto' },
];

export const Header: React.FC<HeaderProps> = ({ activeSection, onNavigate }) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#FF717F] shadow-[0_2px_10px_rgba(28,25,25,0.12)]">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-2.5 sm:px-8 md:py-3">
        <button
          type="button"
          onClick={() => onNavigate('presentacion')}
          aria-label="Ir a Presentación - MARQ"
          className="group relative flex shrink-0 items-center rounded-full p-0.5 transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1919]"
        >
          <img
            src="/assets/extracted/marq-logo-header.png"
            alt="MARQ Logo"
            referrerPolicy="no-referrer"
            className="h-10 w-10 object-contain sm:h-12 sm:w-12"
          />
        </button>

        <nav
          aria-label="Navegación principal"
          className="flex flex-1 items-center justify-end gap-2 sm:justify-center sm:gap-5 md:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-display whitespace-nowrap shrink-0 cursor-pointer rounded-full bg-[#1C1919] px-3.5 py-2 text-[11px] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1919] sm:px-6 sm:py-2.5 sm:text-sm md:px-8 md:text-base ${
                  isActive ? 'text-[#A1D1B1]' : 'text-[#FF717F] hover:brightness-110'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden w-12 shrink-0 md:block" aria-hidden="true" />
      </div>
    </header>
  );
};
