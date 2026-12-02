import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ZoomIn, ZoomOut } from 'lucide-react';
import type { LightboxItem } from '../data/portfolioData';

interface LightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ item, onClose }) => {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col bg-[#111111]/92 p-4 backdrop-blur-xs sm:p-6"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 pb-3 text-white"
          >
            <div className="min-w-0">
              <h3 className="font-display truncate text-lg text-[#A1D1B1] sm:text-xl">
                {item.title}
              </h3>
              {item.subtitle && (
                <p className="truncate font-body text-sm text-white/80">{item.subtitle}</p>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Ajustar a pantalla' : 'Ampliar detalle'}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-2 font-body text-xs font-semibold text-white transition-colors hover:bg-white/25 active:scale-95"
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="h-4 w-4" aria-hidden="true" />
                    <span>Ajustar</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    <span>Zoom</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar visor"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FF717F] text-[#1C1919] transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Image Stage */}
          <div className="flex flex-1 items-center justify-center overflow-auto">
            <motion.img
              src={item.src}
              alt={item.title}
              referrerPolicy="no-referrer"
              onClick={(e) => {
                e.stopPropagation();
                setZoomed((z) => !z);
              }}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className={`rounded-sm shadow-2xl transition-all duration-300 ${
                zoomed
                  ? 'max-h-none max-w-none w-[125%] cursor-zoom-out sm:w-[115%]'
                  : 'max-h-[82vh] max-w-full cursor-zoom-in object-contain'
              }`}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
