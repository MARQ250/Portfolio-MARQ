import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { TOOL_RATINGS, type LightboxItem } from '../data/portfolioData';

interface HeroPresentationProps {
  onOpenLightbox: (item: LightboxItem) => void;
}

export const HeroPresentation: React.FC<HeroPresentationProps> = ({ onOpenLightbox }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const posterY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const leftTools = TOOL_RATINGS.filter((t) => t.column === 'left');
  const rightTools = TOOL_RATINGS.filter((t) => t.column === 'right');

  const renderToolBlock = (tool: (typeof TOOL_RATINGS)[number], idx: number) => {
    const isHovered = hoveredTool === tool.name;
    return (
      <motion.div
        key={tool.name}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => setHoveredTool(tool.name)}
        onMouseLeave={() => setHoveredTool(null)}
        className="group cursor-default rounded-xl p-2 transition-colors duration-200 hover:bg-[#111111]/[0.04]"
      >
        <div className="mb-2 flex items-baseline justify-between gap-2">
          <span className="font-body text-2xl font-normal tracking-tight text-[#111111] transition-transform duration-200 group-hover:translate-x-0.5 sm:text-[28px]">
            {tool.name}
          </span>
        </div>
        <div className="flex items-center gap-2 sm:gap-2.5" aria-label={`${tool.name}: ${tool.level} de 5`}>
          {Array.from({ length: 5 }).map((_, skullIndex) => {
            const active = skullIndex < tool.level;
            return (
              <motion.img
                key={skullIndex}
                src={active ? '/assets/extracted/skull-active.png' : '/assets/extracted/skull-inactive.png'}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 0.65 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                animate={
                  isHovered && active
                    ? { y: [0, -5, 0], scale: [1, 1.14, 1.05] }
                    : { y: 0, scale: 1 }
                }
                transition={{
                  duration: isHovered ? 0.35 : 0.3,
                  delay: isHovered ? skullIndex * 0.045 : idx * 0.06 + skullIndex * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`h-8 w-8 object-contain select-none sm:h-9 sm:w-9 ${
                  active ? 'drop-shadow-[0_1px_1px_rgba(0,0,0,0.18)]' : 'opacity-85'
                }`}
              />
            );
          })}
        </div>
      </motion.div>
    );
  };

  return (
    <section
      id="presentacion"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#D0AD6A] px-5 py-10 sm:px-10 md:py-14 lg:px-14"
    >
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-start gap-10 lg:grid-cols-[1.08fr_auto_1fr] lg:gap-8">
        {/* Left & Center Column (Poster + Identity + Bio) */}
        <div className="flex flex-col gap-7">
          <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-[240px_1fr] md:grid-cols-[265px_1fr] md:gap-8">
            {/* WANTED Poster */}
            <motion.div
              style={{ y: posterY }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto w-full max-w-[265px] sm:mx-0"
            >
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/extracted/wanted-poster.png',
                    title: 'WANTED — Miguel Restrepo',
                    subtitle: 'Ilustración y montaje gráfico · Presentación personal',
                  })
                }
                aria-label="Ampliar póster WANTED de Miguel Restrepo"
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-sm shadow-[0_14px_28px_rgba(28,25,25,0.28)] transition-transform duration-300 hover:scale-[1.03] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1919]"
              >
                <img
                  src="/assets/extracted/wanted-poster.png"
                  alt="Póster Wanted Dead or Alive de Miguel Restrepo"
                  referrerPolicy="no-referrer"
                  className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </button>
            </motion.div>

            {/* Name & Title */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-start text-center sm:text-left"
            >
              <h1 className="font-display text-[36px] leading-[0.98] tracking-tight text-[#111111] sm:text-[42px] xl:text-[48px]">
                <span className="block">MIGUEL</span>
                <span className="block text-[40px] sm:text-[48px] xl:text-[54px]">ANGEL</span>
                <span className="block text-[30px] sm:text-[34px] xl:text-[39px]">RESTREPO</span>
                <span className="block text-[30px] sm:text-[34px] xl:text-[39px]">QUINTERO</span>
              </h1>
              <div className="mt-4 font-body text-2xl leading-tight font-normal text-[#111111] sm:text-[30px]">
                <p>Graphic Designer</p>
                <p>Writer</p>
              </div>
            </motion.div>
          </div>

          {/* Bio Quote */}
          <motion.blockquote
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[65ch] font-body text-[23px] leading-[1.45] text-[#111111]"
          >
            Entré a este mundo del diseño porque quería dibujar en digital. Aprendiendo nuevas
            cosas, me llamó la atención esto de crear y dar otro punto de vista de una idea con tan
            solo el diseño:{' '}
            <span className="font-medium">
              “Sacando el potencial de lo que se puede contar con solo lo visual”.
            </span>
          </motion.blockquote>
        </div>

        {/* Center Black Divider Line */}
        <div
          className="hidden h-full min-h-[540px] w-[5px] self-stretch rounded-full bg-[#111111] lg:block"
          aria-hidden="true"
        />
        <div className="h-[4px] w-full rounded-full bg-[#111111] lg:hidden" aria-hidden="true" />

        {/* Right Column: TOOLS with organic cream circle backdrop */}
        <div className="relative flex flex-col items-center lg:pl-4">
          {/* Organic #EFEADC cream backdrop matching Page 1 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 right-[-60px] bottom-[-40px] left-[-10px] rounded-[54%_46%_48%_52%/50%_55%_45%_50%] bg-[#EFEADC] sm:left-4 lg:-top-6 lg:-right-24 lg:-bottom-10 lg:left-2"
          />

          <div className="relative z-10 w-full max-w-[540px] py-4 sm:py-6">
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.45 }}
              className="font-display mb-6 text-center text-3xl text-[#111111] sm:text-4xl"
            >
              TOOLS
            </motion.h2>

            {/* Staggered 2-column layout matching Page 1 */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-x-6">
              <div className="flex flex-col gap-8 sm:gap-12">
                {leftTools.map((tool, i) => renderToolBlock(tool, i * 2))}
              </div>
              <div className="flex flex-col gap-8 sm:mt-14 sm:gap-12">
                {rightTools.map((tool, i) => renderToolBlock(tool, i * 2 + 1))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
