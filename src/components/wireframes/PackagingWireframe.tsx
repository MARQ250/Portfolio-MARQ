import React from 'react';
import { motion } from 'motion/react';
import type { LightboxItem } from '../../data/portfolioData';

interface PackagingWireframeProps {
  onOpenLightbox: (item: LightboxItem) => void;
}

export const PackagingWireframe: React.FC<PackagingWireframeProps> = ({ onOpenLightbox }) => {
  return (
    <div className="w-full overflow-hidden text-[#111111]">
      {/* Intro Band */}
      <div
        className="px-5 py-7 sm:px-10 md:px-14"
        style={{
          background: 'linear-gradient(180deg, #8FB6B0 0%, #CFD6CA 55%, #E5E0D2 100%)',
        }}
      >
        <div className="mx-auto max-w-[1240px] space-y-4 font-body text-[23px] leading-relaxed">
          <p className="font-medium">
            Desarrollo de propuestas visuales para empaques y presentación de productos.
          </p>
          <p className="font-semibold">Proyecto creado enfocado en esto:</p>
        </div>
      </div>

      {/* Boceto Panel */}
      <div className="border-y-[10px] border-[#007A7D] bg-[#E9E8E8] px-4 py-6 sm:px-10 sm:py-8">
        <div className="mx-auto max-w-[1240px]">
          <motion.button
            type="button"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={() =>
              onOpenLightbox({
                src: '/assets/extracted/mrmitt-box-boceto.png',
                title: 'Boceto de Empaque — Caja Mr. Mitt',
                subtitle: 'Troquel plano y bocetación de caras, laberinto y tabla nutricional',
              })
            }
            aria-label="Ampliar boceto de caja de cereal Mr. Mitt"
            className="group block w-full cursor-zoom-in overflow-hidden rounded-sm"
          >
            <img
              src="/assets/extracted/mrmitt-box-boceto.png"
              alt="Boceto de diseño plano de caja de cereal Mr. Mitt"
              referrerPolicy="no-referrer"
              className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
            />
          </motion.button>
        </div>
      </div>

      {/* Diseño Final Panel */}
      <div className="bg-[#393B76] px-4 py-8 sm:px-10 sm:py-10">
        <div className="mx-auto max-w-[1240px]">
          <h4 className="font-display mb-5 text-center text-3xl text-white sm:text-4xl">
            Diseño Final
          </h4>
          <motion.button
            type="button"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={() =>
              onOpenLightbox({
                src: '/assets/extracted/mrmitt-box-final.png',
                title: 'Diseño Final de Empaque — Caja Mr. Mitt',
                subtitle: 'Arte final completo desplegado listo para impresión y troquelado',
              })
            }
            aria-label="Ampliar diseño final del empaque Mr. Mitt"
            className="group block w-full cursor-zoom-in overflow-hidden rounded-sm"
          >
            <img
              src="/assets/extracted/mrmitt-box-final.png"
              alt="Diseño final desplegado de caja de cereal Mr. Mitt"
              referrerPolicy="no-referrer"
              className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
            />
          </motion.button>
        </div>
      </div>
    </div>
  );
};
