import React from 'react';
import { motion } from 'motion/react';
import type { LightboxItem } from '../../data/portfolioData';

interface AdvertisingWireframeProps {
  onOpenLightbox: (item: LightboxItem) => void;
}

export const AdvertisingWireframe: React.FC<AdvertisingWireframeProps> = ({ onOpenLightbox }) => {
  return (
    <div className="w-full overflow-hidden text-[#111111]">
      {/* Intro Band */}
      <div
        className="px-5 py-7 sm:px-10 md:px-14"
        style={{
          background: 'linear-gradient(180deg, #B9575A 0%, #B25157 50%, #9B4B4E 100%)',
        }}
      >
        <div className="mx-auto max-w-[1240px] space-y-4 font-body text-[23px] leading-relaxed text-[#111111]">
          <p className="font-medium">
            Creación de piezas gráficas para redes sociales, publicidad digital y material
            promocional.
          </p>
          <p className="font-semibold">Proyecto creado enfocado en esto:</p>
        </div>
      </div>

      {/* JCDecaux Bus Shelter Mockup */}
      <div className="relative w-full overflow-hidden bg-[#3C3B39]">
        <motion.button
          type="button"
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onClick={() =>
            onOpenLightbox({
              src: '/assets/extracted/jcdecaux-mockup.png',
              title: 'Mockup JCDecaux — Publicidad Exterior Mr. Mitt',
              subtitle: '“El sabor tradicional de las Rosquillas · 12 mil pesitos”',
            })
          }
          aria-label="Ampliar mockup publicitario JCDecaux de Mr. Mitt"
          className="group block w-full cursor-zoom-in overflow-hidden"
        >
          <img
            src="/assets/extracted/jcdecaux-mockup.png"
            alt="Mockup de valla publicitaria JCDecaux con anuncio de Mr. Mitt"
            referrerPolicy="no-referrer"
            className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </motion.button>
      </div>

      {/* Bottom Split: Instagram Post + Vertical Ad Poster */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left: Anuncio y un post de Instagram */}
        <div className="flex flex-col bg-[#FF717F]">
          <div className="px-6 py-8 text-center sm:px-10 sm:py-10">
            <h4 className="font-display text-3xl leading-tight text-[#111111] sm:text-4xl">
              Anuncio y un
              <br />
              post de
              <br />
              Instagram
            </h4>
          </div>
          <div
            className="flex flex-1 items-center justify-center p-5 sm:p-8"
            style={{
              background: 'linear-gradient(135deg, #DE1B1C 0%, #B83A1F 50%, #7B3E65 100%)',
            }}
          >
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: '/assets/extracted/instagram-post-mockup.png',
                  title: 'Post de Instagram — Mr. Mitt',
                  subtitle: 'Pieza promocional para redes sociales (@Mr.Mit)',
                })
              }
              aria-label="Ampliar post de Instagram de Mr. Mitt"
              className="group block w-full max-w-[500px] cursor-zoom-in overflow-hidden rounded-sm shadow-[0_16px_32px_rgba(0,0,0,0.28)] transition-transform duration-300 hover:scale-[1.02] active:scale-[0.99]"
            >
              <img
                src="/assets/extracted/instagram-post-mockup.png"
                alt="Mockup de publicación de Instagram de Mr. Mitt"
                referrerPolicy="no-referrer"
                className="h-auto w-full object-cover"
              />
            </button>
          </div>
        </div>

        {/* Right: Vertical Ad Poster */}
        <div className="flex items-stretch bg-[#2B1B0E]">
          <button
            type="button"
            onClick={() =>
              onOpenLightbox({
                src: '/assets/extracted/mrmitt-ad-poster.png',
                title: 'Afiche Promocional — Mr. Mitt',
                subtitle: 'NUEVO · El Sabor tradicional de las Rosquillas · 12 mil pesitos',
              })
            }
            aria-label="Ampliar afiche promocional de Mr. Mitt"
            className="group block w-full cursor-zoom-in overflow-hidden"
          >
            <img
              src="/assets/extracted/mrmitt-ad-poster.png"
              alt="Afiche publicitario Mr. Mitt: Nuevo, El Sabor tradicional de las Rosquillas, 12 mil pesitos"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </button>
        </div>
      </div>
    </div>
  );
};
