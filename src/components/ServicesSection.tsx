import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES, type LightboxItem, type ServiceId } from '../data/portfolioData';
import { IdentityWireframe } from './wireframes/IdentityWireframe';
import { AdvertisingWireframe } from './wireframes/AdvertisingWireframe';
import { PackagingWireframe } from './wireframes/PackagingWireframe';
import { BrandCommsWireframe } from './wireframes/BrandCommsWireframe';

interface ServicesSectionProps {
  onOpenLightbox: (item: LightboxItem) => void;
  onGoToContact: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenLightbox,
  onGoToContact,
}) => {
  const [openServices, setOpenServices] = useState<Record<ServiceId, boolean>>({
    identidad: false,
    publicitario: false,
    empaques: false,
    comunicacion: false,
  });

  const toggleService = (id: ServiceId) => {
    setOpenServices((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const renderWireframe = (id: ServiceId) => {
    switch (id) {
      case 'identidad':
        return (
          <IdentityWireframe onOpenLightbox={onOpenLightbox} onGoToContact={onGoToContact} />
        );
      case 'publicitario':
        return <AdvertisingWireframe onOpenLightbox={onOpenLightbox} />;
      case 'empaques':
        return <PackagingWireframe onOpenLightbox={onOpenLightbox} />;
      case 'comunicacion':
        return <BrandCommsWireframe onOpenLightbox={onOpenLightbox} />;
    }
  };

  return (
    <section id="servicios" className="w-full bg-[#EFEADC]">
      {/* Intro Statement from Page 2 */}
      <div className="mx-auto max-w-[1380px] px-5 py-10 sm:px-10 md:py-14 lg:px-14">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-display max-w-[1100px] text-[23px] leading-[1.45] text-[#111111] md:text-[26px]"
        >
          MARQ ofrece servicios de diseño gráfico y comunicación visual enfocados en pequeñas
          empresas y emprendimientos, ayudándolos a construir una identidad propia y destacar frente
          a la competencia.
        </motion.p>
      </div>

      {/* 4 Interactive Service Banners + Inverted Black Triangle Accordions */}
      <div className="flex w-full flex-col">
        {SERVICES.map((service) => {
          const isOpen = openServices[service.id];
          const panelId = `wireframe-panel-${service.id}`;

          return (
            <div key={service.id} className="w-full border-t border-[#111111]/10">
              {/* Banner Header */}
              <div
                className={`relative overflow-hidden transition-shadow duration-300 ${
                  isOpen &&
                  service.id !== 'identidad' &&
                  service.id !== 'publicitario' &&
                  service.id !== 'empaques' &&
                  service.id !== 'comunicacion'
                    ? 'shadow-[inset_0_-2px_0_rgba(17,17,17,0.18)]'
                    : ''
                }`}
              >
                {/* Background artwork texture blended identically to Page 2 */}
                <img
                  src={service.previewImage}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className={`pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-multiply transition-opacity duration-300 ${
                    isOpen &&
                    (service.id === 'identidad' ||
                      service.id === 'publicitario' ||
                      service.id === 'empaques' ||
                      service.id === 'comunicacion')
                      ? 'opacity-0'
                      : 'opacity-30'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      isOpen && service.id === 'identidad'
                        ? 'linear-gradient(180deg, #FBD067 0%, #F9E078 55%, #F8E882 100%)'
                        : isOpen && service.id === 'publicitario'
                          ? 'linear-gradient(180deg, #D56667 0%, #C65C5F 55%, #B9575A 100%)'
                          : isOpen && service.id === 'empaques'
                            ? 'linear-gradient(180deg, #138284 0%, #519C9A 55%, #8FB6B0 100%)'
                            : isOpen && service.id === 'comunicacion'
                              ? 'linear-gradient(180deg, #8E9ECF 0%, #AFB8D2 55%, #CFD1D4 100%)'
                              : service.headerGradient,
                  }}
                />

                <div className="relative z-10 mx-auto flex max-w-[1380px] flex-col px-5 pt-5 pb-3 sm:px-10 md:pt-7 md:pb-4 lg:px-14">
                  <div className="flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => toggleService(service.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="font-display group flex flex-1 cursor-pointer items-center justify-between gap-4 text-left text-2xl leading-tight text-[#111111] transition-transform duration-200 hover:translate-x-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] sm:text-3xl md:text-[38px]"
                    >
                      <span>{service.title}</span>

                      {/* Subtle open indicator matching the rotated black triangle from Pages 3-6 */}
                      <span
                        className={`inline-flex shrink-0 items-center gap-2 text-xs font-body font-semibold tracking-wide transition-opacity duration-200 ${
                          isOpen ? 'opacity-100' : 'opacity-0 group-hover:opacity-75'
                        }`}
                      >
                        <span className="hidden sm:inline">
                          {isOpen ? 'Proyecto abierto' : 'Ver proyecto'}
                        </span>
                      </span>
                    </button>
                  </div>

                  {/* Centered Inverted Black Triangle Toggle Button (▼) */}
                  <div className="mt-4 flex justify-center sm:mt-5">
                    <button
                      type="button"
                      onClick={() => toggleService(service.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      aria-label={
                        isOpen
                          ? `Cerrar desplegable de ${service.title}`
                          : `Abrir desplegable de ${service.title}`
                      }
                      className="group flex h-11 w-20 cursor-pointer items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                    >
                      <motion.svg
                        width="32"
                        height="22"
                        viewBox="0 0 32 22"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                        className="drop-shadow-[0_1px_1px_rgba(255,255,255,0.35)]"
                      >
                        <path d="M16 21L1 1H31L16 21Z" fill="#111111" />
                      </motion.svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* Smooth Accordion Wireframe Content (Pages 3, 4, 5, 6) */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    {renderWireframe(service.id)}

                    {/* Bottom close control for long wireframes */}
                    <div className="flex justify-center border-t border-[#111111]/10 bg-[#EFEADC] px-4 py-5 sm:py-6">
                      <button
                        type="button"
                        onClick={() => toggleService(service.id)}
                        className="font-body inline-flex cursor-pointer items-center gap-3.5 rounded-full px-7 py-3 text-[19px] font-semibold text-[#111111] transition-colors hover:bg-[#111111]/10 active:scale-95 sm:px-8 sm:py-3.5 sm:text-[23px]"
                      >
                        <span>Cerrar {service.title}</span>
                        <svg
                          width="22"
                          height="16"
                          viewBox="0 0 32 22"
                          fill="none"
                          className="shrink-0 rotate-180"
                          aria-hidden="true"
                        >
                          <path d="M16 21L1 1H31L16 21Z" fill="#111111" />
                        </svg>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};
