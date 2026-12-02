import React from 'react';
import { motion } from 'motion/react';
import type { LightboxItem } from '../../data/portfolioData';

interface BrandCommsWireframeProps {
  onOpenLightbox: (item: LightboxItem) => void;
}

export const BrandCommsWireframe: React.FC<BrandCommsWireframeProps> = ({ onOpenLightbox }) => {
  return (
    <div className="w-full overflow-hidden text-[#111111]">
      {/* Intro Band */}
      <div
        className="px-5 py-7 sm:px-10 md:px-14"
        style={{
          background: 'linear-gradient(180deg, #CFD1D4 0%, #E7E2D5 60%, #EDE8DA 100%)',
        }}
      >
        <div className="mx-auto max-w-[1240px] space-y-4 font-body text-[23px] leading-relaxed">
          <p className="font-medium">
            Creación de recursos gráficos atractivos y versátiles que permitan transmitir mensajes y
            conectar con los clientes.
          </p>
          <p className="font-semibold">Proyecto creado enfocado en:</p>
        </div>
      </div>

      {/* FRENATON Logo Banner */}
      <div className="w-full bg-[#161A1D]">
        <motion.button
          type="button"
          whileHover={{ scale: 1.008 }}
          onClick={() =>
            onOpenLightbox({
              src: '/assets/extracted/frenaton-logo.png',
              title: 'FRENATON SERVI FRENOS — Propuesta de Aviso',
              subtitle: 'Diseño gráfico principal para comunicación visual de marca',
            })
          }
          aria-label="Ampliar logotipo FRENATON SERVI FRENOS"
          className="group block w-full cursor-zoom-in overflow-hidden"
        >
          <img
            src="/assets/extracted/frenaton-logo.png"
            alt="Logotipo FRENATON SERVI FRENOS Especialistas comprometidos con su seguridad"
            referrerPolicy="no-referrer"
            className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
          />
        </motion.button>
      </div>

      {/* Facade Mockup 1 */}
      <div className="w-full overflow-hidden bg-[#1D2227]">
        <button
          type="button"
          onClick={() =>
            onOpenLightbox({
              src: '/assets/extracted/frenaton-facade-1.png',
              title: 'FRENATON — Montaje de Fachada Comercial',
              subtitle: 'Visualización arquitectónica inicial del rótulo sobre fachada',
            })
          }
          aria-label="Ampliar montaje en fachada moderna FRENATON"
          className="group block w-full cursor-zoom-in overflow-hidden"
        >
          <img
            src="/assets/extracted/frenaton-facade-1.png"
            alt="Montaje del aviso FRENATON SERVI FRENOS sobre fachada moderna"
            referrerPolicy="no-referrer"
            className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
          />
        </button>
      </div>

      {/* Story Explanation Band */}
      <div className="bg-[#F9E7D7] px-5 py-6 sm:px-10 md:px-14">
        <p className="mx-auto max-w-[1240px] font-body text-[23px] leading-relaxed font-medium text-[#111111]">
          Después de enviar la propuesta, el señor me pidió que editara una foto del frente del
          local, simulando que el cartel ya está ahí. Lo hice utilizando Photoshop.
        </p>
      </div>

      {/* Facade Mockup 2 (Photoshop simulation) */}
      <div className="w-full overflow-hidden bg-[#1D2227]">
        <button
          type="button"
          onClick={() =>
            onOpenLightbox({
              src: '/assets/extracted/frenaton-facade-2.png',
              title: 'FRENATON — Simulación Fotográfica en Local Real',
              subtitle: 'Fotomontaje en Photoshop sobre la fachada real del establecimiento',
            })
          }
          aria-label="Ampliar fotomontaje en local real de FRENATON"
          className="group block w-full cursor-zoom-in overflow-hidden"
        >
          <img
            src="/assets/extracted/frenaton-facade-2.png"
            alt="Fotomontaje en Photoshop del aviso FRENATON en el frente del local real"
            referrerPolicy="no-referrer"
            className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
          />
        </button>
      </div>
    </div>
  );
};
