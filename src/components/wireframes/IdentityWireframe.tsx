import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy } from 'lucide-react';
import { MR_MITT_PALETTE, type LightboxItem } from '../../data/portfolioData';

interface IdentityWireframeProps {
  onOpenLightbox: (item: LightboxItem) => void;
  onGoToContact?: () => void;
}

export const IdentityWireframe: React.FC<IdentityWireframeProps> = ({
  onOpenLightbox,
}) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = (hex: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <div className="w-full overflow-hidden text-[#111111]">
      {/* Intro Band — continuous gradient from header above */}
      <div
        className="px-5 py-7 sm:px-10 md:px-14"
        style={{
          background: 'linear-gradient(180deg, #F8E882 0%, #E7D2BC 52%, #C4B7B9 100%)',
        }}
      >
        <div className="mx-auto max-w-[1240px] space-y-4 font-body text-[23px] leading-relaxed">
          <p className="font-medium">
            Creación de logotipos, paletas de colores, tipografías y elementos gráficos que
            representen la esencia de cada marca.
          </p>
          <p className="font-semibold">Proyecto creado enfocado en esto:</p>
        </div>
      </div>

      {/* Sunset Hero Banner */}
      <div className="relative w-full overflow-hidden bg-[#1D1533]">
        <button
          type="button"
          onClick={() =>
            onOpenLightbox({
              src: '/assets/aistudio/image_c30a2200.png',
              title: 'Nestlé · Mr. Mitt — Presentación de Marca',
              subtitle: 'Ilustración principal y arquitectura de marca en escenario atardecer',
            })
          }
          aria-label="Ampliar ilustración principal de Mr. Mitt"
          className="group block w-full cursor-zoom-in overflow-hidden"
        >
          <img
            src="/assets/aistudio/image_c30a2200.png"
            alt="Mr. Mitt y Nestlé — Ilustración atardecer en la playa"
            referrerPolicy="no-referrer"
            className="aspect-[1600/706] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
          />
        </button>
      </div>

      {/* Story Section & Brand Cards */}
      <div
        className="px-5 py-10 sm:px-10 md:px-14 md:py-14"
        style={{
          background: 'linear-gradient(180deg, #1D1533 0%, #3E3168 48%, #B85B68 100%)',
        }}
      >
        <div className="mx-auto max-w-[1240px]">
          <div className="mx-auto max-w-[820px] text-center">
            <h4 className="font-body text-xl font-semibold text-[#F7E93E] sm:text-2xl">
              ¡El sabor de una rosquilla llega al desayuno!
            </h4>
            <p className="mt-4 font-body text-[23px] leading-relaxed text-[#F7E93E]">
              Nestlé y Mr. Mit una empresa creada por la pasion y el amor a un sabor, un cereal
              para recargar la energia.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
            {/* Nestlé Card */}
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[28px] bg-[#7B9FC8] p-7 shadow-[0_12px_28px_rgba(0,0,0,0.22)] sm:p-9"
            >
              <img
                src="/assets/extracted/nestle-logo.png"
                alt="Logo Nestlé"
                referrerPolicy="no-referrer"
                className="mb-5 h-10 w-auto object-contain sm:h-12"
              />
              <p className="font-body text-[23px] leading-[1.45] text-[#111111]">
                Nestlé es la empresa de alimentos y bebidas más grande del mundo, con más de 150 años
                de historia y presencia en más de 180 países. Se caracteriza por crear productos que
                forman parte del día a día de millones de personas, especialmente en categorías como
                cereales, chocolates, lácteos, alimentos infantiles y bebidas. Además, la compañía
                destaca por su constante innovación en nutrición, altos estándares de calidad y
                compromiso con el bienestar familiar. Al impulsar propuestas frescas como Mr. Mitt,
                Nestlé une su trayectoria global con el encanto de una marca cercana para
                transformar cada desayuno en un momento especial.
              </p>
            </motion.article>

            {/* Mr. Mitt Card */}
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[28px] bg-[#EB587A] p-7 shadow-[0_12px_28px_rgba(0,0,0,0.22)] sm:p-9"
            >
              <div className="mb-4 flex justify-end">
                <img
                  src="/assets/extracted/mrmitt-logo.png"
                  alt="Logo Mr. Mitt"
                  referrerPolicy="no-referrer"
                  className="h-14 w-auto object-contain sm:h-16"
                />
              </div>
              <p className="font-body text-[23px] leading-[1.45] text-[#111111]">
                Mr. Mit nació como una pequeña marca de cereales en un taller artesanal, donde la
                idea principal era crear desayunos diferentes, divertidos y nutritivos. Su producto
                fue el cereal de rosquillas, un concepto innovador que combinaba la textura crujiente
                con sabores de trigo. La propuesta llamó la atención de Nestlé, que decidió asociarse
                con Mr. Mit para llevar su creatividad a un público más amplio. Juntos, construyeron
                una marca que no solo vende cereal, sino momentos únicos para empezar el día con
                energía y una sonrisa. Su carácter alegre y nostálgico convierte cada caja en una
                experiencia memorable.
              </p>
            </motion.article>
          </div>
        </div>
      </div>

      {/* Público Objetivo & Nombre del Producto */}
      <div
        className="px-5 py-10 sm:px-10 md:px-14 md:py-12"
        style={{
          background:
            'linear-gradient(180deg, #F7E93E 0%, #F4B947 38%, #EB587A 76%, #D85273 100%)',
        }}
      >
        <div className="mx-auto max-w-[1240px] space-y-10">
          <div>
            <h4 className="font-display text-2xl text-[#111111] sm:text-[28px]">
              Publico Objetivo:
            </h4>
            <p className="mt-3 max-w-[75ch] font-body text-[23px] leading-relaxed text-[#111111]">
              El publico dirigido son los padres de los niños entre 8 y 14 años, ya que es la edad
              en la que estan los niños viendo programas animados, y la semejanza de “Mr. Mit” con
              los Carton.
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <h4 className="font-display text-2xl text-[#111111] sm:text-[28px]">
                Nombre del producto:
              </h4>
              <p className="mt-3 max-w-[38ch] font-body text-[23px] leading-relaxed text-[#111111]">
                Mr. Mit es el nombre del producto y del personaje, un nombre facil de recordar y
                clasico.
              </p>
            </div>
            <div className="flex justify-center md:justify-end">
              <img
                src="/assets/extracted/mrmitt-logo.png"
                alt="Mr. Mitt logotipo principal"
                referrerPolicy="no-referrer"
                className="h-24 w-auto object-contain transition-transform duration-300 hover:scale-105 sm:h-32"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tipografías & Paleta de Colores */}
      <div
        className="px-5 py-10 sm:px-10 md:px-14 md:py-14"
        style={{
          background:
            'linear-gradient(180deg, #D85273 0%, #C84D6E 22%, #DB7F9C 68%, #E8A6BD 100%)',
        }}
      >
        <div className="mx-auto max-w-[1240px] space-y-12">
          <div>
            <h4 className="font-display text-2xl text-[#111111] sm:text-3xl">Tipografías</h4>

            <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-[360px_1fr]">
              <p className="font-body text-[23px] leading-relaxed text-[#111111]">
                La tipografia principal “Antaponi” la escogi porque es mas juguetona, para el titulo,
                mas no sirve para un parrafo largo, ya que no es legible facilmente, en cambio la
                tipografia secundaria “Bell MT” la escogi por su facil legibilidad y que es mas
                profecional.
              </p>

              <div className="space-y-8">
                {/* Antaponi specimen extracted directly from PDF */}
                <div className="flex justify-start lg:justify-end">
                  <img
                    src="/assets/extracted/antaponi-specimen.png"
                    alt="Tipografía Antaponi script regular: abecedario y números"
                    referrerPolicy="no-referrer"
                    className="max-h-[175px] w-auto max-w-full object-contain"
                  />
                </div>

                {/* Bell MT specimen */}
                <div className="font-bell text-right text-[#111111]">
                  <p className="text-[23px]">Bell MT.</p>
                  <p className="mt-1 text-[23px] tracking-wide break-words">
                    ABCDEFGHIJKLMNOPQRSTUVWXYZ
                  </p>
                  <p className="text-[23px] tracking-wide break-words">
                    abcdefghijklmnopqrstuvwxyz
                  </p>
                  <p className="text-[23px] tracking-wider">1234567890</p>
                </div>
              </div>
            </div>
          </div>

          {/* 5 Hook Swatches */}
          <div className="pt-2">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
              {MR_MITT_PALETTE.map((swatch) => {
                const isCopied = copiedHex === swatch.hexLabel;
                return (
                  <motion.button
                    key={swatch.hexLabel}
                    type="button"
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleCopyHex(swatch.hexLabel)}
                    title={`Copiar ${swatch.hexLabel}`}
                    className="group flex cursor-pointer flex-col items-center rounded-2xl p-3 text-center transition-colors duration-200 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                  >
                    <img
                      src={swatch.hookImage}
                      alt={`Muestra de color ${swatch.hexLabel}`}
                      referrerPolicy="no-referrer"
                      className="h-36 w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:h-44"
                    />
                    <div className="mt-3 flex items-center gap-1.5 font-body text-sm font-bold text-[#111111] sm:text-base">
                      <span>{swatch.hexLabel}</span>
                      {isCopied ? (
                        <Check className="h-4 w-4 text-[#111111]" aria-hidden="true" />
                      ) : (
                        <Copy
                          className="h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p className="mt-0.5 font-body text-xs leading-snug text-[#111111]/90 tabular-nums sm:text-sm">
                      {swatch.rgb}
                    </p>
                    <p className="font-body text-xs leading-snug text-[#111111]/90 tabular-nums sm:text-sm">
                      {swatch.cmyk}
                    </p>
                    {isCopied && (
                      <span className="mt-1 font-body text-xs font-semibold text-[#111111]">
                        ¡Copiado!
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-10 grid grid-cols-1 items-center gap-6 md:grid-cols-2">
              <h4 className="font-display text-[44.5px] text-[#F7E93E]">
                Paleta de Colores
              </h4>
              <p className="font-body text-[23px] leading-relaxed text-[#111111]">
                Escogi estos colores mas pasteles, por su simplicidad y paz que ofrecen, son los
                colores principales que porta el personaje.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Proceso de creación del personaje */}
      <div
        className="px-5 pt-10 pb-0 sm:px-10 md:px-14"
        style={{
          background: 'linear-gradient(180deg, #B44B6F 0%, #4E3E74 30%, #0C6CB0 72%, #007A8A 100%)',
        }}
      >
        <div className="mx-auto max-w-[1240px]">
          <h4 className="font-display text-center text-2xl text-[#d9eb58] sm:text-3xl">
            Proceso de creacion del personaje
          </h4>

          <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-[290px_1fr_300px]">
            {/* Mr. Mitt Standing Character */}
            <div className="flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/extracted/mrmitt-character.png',
                    title: 'Personaje Mr. Mitt',
                    subtitle: 'Diseño final del personaje con trazos estilo cómic y paleta pastel',
                  })
                }
                aria-label="Ampliar ilustración del personaje Mr. Mitt"
                className="cursor-zoom-in transition-transform duration-300 hover:scale-[1.03]"
              >
                <img
                  src="/assets/extracted/mrmitt-character.png"
                  alt="Ilustración del personaje Mr. Mitt"
                  referrerPolicy="no-referrer"
                  className="h-auto max-h-[430px] w-auto object-contain"
                />
              </button>
            </div>

            {/* Process Narrative */}
            <div className="space-y-4 self-center pb-8 font-body text-[23px] leading-relaxed text-[#111111]">
              <p>
                El Personaje Mr. Mit, fue inspirado de la serie animada de television “Tio Grandpa”
                no tomamos inspiracion del mundo medio distopico en el que vive el anciano, si no
                en la idea de que un abuelo puede llevarte de paseo con sus historias atraves de
                sus años de vida.
              </p>
              <p>
                Ademas, queria que el personaje tuviera un poco del estilo de un comic, en ciertos
                lados con trazos mas marcados.
              </p>
              <p>
                El personaje tiene un Banjo, ademas de su caña de pesca, el Banjo sirve para agregar
                mas cosas que representan a Mr. Mit sin necesidad de que este el personaje.
              </p>
            </div>

            {/* Banjo + Tio Grandpa */}
            <div className="flex flex-col items-center justify-end gap-4">
              <div className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: '/assets/extracted/mrmitt-banjo.png',
                      title: 'Banjo de Mr. Mitt',
                      subtitle: 'Elemento icónico secundario de identidad de marca',
                    })
                  }
                  aria-label="Ampliar ilustración del Banjo"
                  className="cursor-zoom-in transition-transform duration-300 hover:scale-105"
                >
                  <img
                    src="/assets/extracted/mrmitt-banjo.png"
                    alt="Ilustración del Banjo de Mr. Mitt"
                    referrerPolicy="no-referrer"
                    className="h-32 w-auto object-contain sm:h-36"
                  />
                </button>
                <span className="mt-1 font-bell text-2xl text-[#111111]">Banjo</span>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/extracted/tio-grandpa.png',
                    title: 'Referencia de inspiración: Tío Grandpa',
                    subtitle: 'Referente conceptual de calidez narrativa e historias',
                  })
                }
                aria-label="Ampliar ilustración de referencia Tío Grandpa"
                className="cursor-zoom-in transition-transform duration-300 hover:scale-105"
              >
                <img
                  src="/assets/extracted/tio-grandpa.png"
                  alt="Personaje de referencia Tío Grandpa"
                  referrerPolicy="no-referrer"
                  className="h-auto max-h-[210px] w-auto object-contain"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
