import React from 'react';
import { SOCIAL_LINKS } from '../data/portfolioData';

interface FooterProps {
  onScrollTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollTop }) => {
  return (
    <footer className="sticky bottom-0 z-40 w-full bg-[#FF717F] px-5 py-3 shadow-[0_-2px_10px_rgba(28,25,25,0.12)] sm:px-10 md:py-3.5 lg:px-14">
      <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-4">
        <p className="font-body text-[23px] font-semibold text-[#1C1919]">
          MARQ · Miguel Ángel Restrepo Quintero
        </p>

        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onScrollTop}
            aria-label="Volver al inicio — MARQ"
            className="cursor-pointer rounded-full transition-transform duration-200 hover:-translate-y-1 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1919]"
          >
            <img
              src="/assets/extracted/marq-logo-footer.png"
              alt="MARQ"
              referrerPolicy="no-referrer"
              className="h-11 w-11 object-contain sm:h-12 sm:w-12"
            />
          </button>

          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              title={item.label}
              className="inline-flex rounded-full transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:drop-shadow-[0_4px_8px_rgba(28,25,25,0.28)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1919]"
            >
              <img
                src={item.icon}
                alt={item.label}
                referrerPolicy="no-referrer"
                className="h-11 w-11 object-contain sm:h-12 sm:w-12"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
