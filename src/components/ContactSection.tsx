import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { CONTACT_SERVICES } from '../data/portfolioData';

interface ContactSectionProps {
  highlightTrigger: number;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ highlightTrigger }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Diseño de identidad visual',
    'Diseño publicitario',
    'Diseño de empaques',
    'Diseño visual para marcas',
  ]);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setErrorMsg('Por favor ingresa tu nombre y correo electrónico.');
      return;
    }
    setErrorMsg(null);
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 550);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    setErrorMsg(null);
  };

  return (
    <section
      id="contacto"
      key={highlightTrigger > 0 ? `contact-${highlightTrigger}` : 'contact-base'}
      className={`relative w-full overflow-hidden bg-[#C7DAFF] px-5 pt-10 pb-14 sm:px-10 md:pt-14 md:pb-20 lg:px-14 ${
        highlightTrigger > 0 ? 'animate-contact-highlight' : ''
      }`}
    >
      <div className="mx-auto max-w-[1160px]">
        {/* MARQ Pink Stamp Emblem */}
        <motion.div
          initial={{ opacity: 0, y: 14, rotate: -1 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex justify-center"
        >
          <img
            src="/assets/extracted/marq-stamp-pink.png"
            alt="Sello gráfico MARQ"
            referrerPolicy="no-referrer"
            className="h-auto w-full max-w-[540px] object-contain transition-transform duration-300 hover:scale-[1.02]"
          />
        </motion.div>

        {/* Form Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-display text-2xl text-[#111111] sm:text-3xl md:text-[34px]">
            Nosotros te contactamos:
          </h2>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 rounded-2xl bg-white/95 p-8 shadow-[0_14px_30px_rgba(28,25,25,0.12)] sm:p-10"
            >
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#A1D1B1] text-[#1C1919]">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-2xl text-[#111111]">
                    ¡Mensaje enviado con éxito!
                  </h3>
                  <p className="mt-1 font-body text-[23px] leading-relaxed text-[#111111]/85">
                    Gracias, <span className="font-semibold">{name}</span>. Miguel Ángel (MARQ) se
                    pondrá en contacto contigo a{' '}
                    <span className="font-semibold">{email}</span> muy pronto.
                  </p>
                </div>
              </div>

              {selectedServices.length > 0 && (
                <div className="mt-5 border-t border-[#111111]/10 pt-4 font-body text-base text-[#111111]/80">
                  <span className="font-semibold text-[#111111]">Servicios seleccionados: </span>
                  {selectedServices.join(' · ')}
                </div>
              )}

              <button
                type="button"
                onClick={handleReset}
                className="font-display mt-6 cursor-pointer rounded-full bg-[#E1A140] px-7 py-2.5 text-base text-[#111111] transition-all duration-200 hover:brightness-105 active:scale-95"
              >
                Enviar otra consulta
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
              {/* Nombre */}
              <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[270px_1fr] sm:gap-4">
                <label
                  htmlFor="contact-name"
                  className="font-body text-[23px] font-bold text-[#111111]"
                >
                  Nombre:
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="cliente@"
                  required
                  className="w-full bg-white px-4 py-2.5 font-body text-base text-[#111111] placeholder:text-[#8E939D] placeholder:italic focus:outline-2 focus:outline-[#1C1919] sm:text-lg"
                />
              </div>

              {/* Correo electronico */}
              <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[270px_1fr] sm:gap-4">
                <label
                  htmlFor="contact-email"
                  className="font-body text-[23px] font-bold text-[#111111]"
                >
                  Correo electronico:
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="cliente@"
                  required
                  className="w-full bg-white px-4 py-2.5 font-body text-base text-[#111111] placeholder:text-[#8E939D] placeholder:italic focus:outline-2 focus:outline-[#1C1919] sm:text-lg"
                />
              </div>

              {/* Servicio(s) que necesitas */}
              <div className="pt-2">
                <p className="font-body text-[23px] font-bold text-[#111111]">
                  Servicio(s) que necesitas:
                </p>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:pl-16">
                  {CONTACT_SERVICES.map((service) => {
                    const checked = selectedServices.includes(service);
                    return (
                      <label
                        key={service}
                        className="group flex cursor-pointer items-center gap-3.5 select-none"
                      >
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => toggleService(service)}
                          className={`flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-sm border transition-all duration-150 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1919] ${
                            checked
                              ? 'border-[#B6C4DE] bg-white text-[#6C88BE]'
                              : 'border-[#B6C4DE] bg-white/85 text-transparent hover:bg-white'
                          }`}
                        >
                          <Check className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
                        </button>
                        <span
                          onClick={() => toggleService(service)}
                          className="font-body text-[23px] font-bold text-[#111111] transition-colors group-hover:text-[#1C1919]/80"
                        >
                          {service}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Cuentanos mas de lo que necesitas */}
              <div className="pt-2">
                <label
                  htmlFor="contact-message"
                  className="block font-body text-[23px] font-bold text-[#111111]"
                >
                  Cuentanos mas de lo que necesitas:
                </label>
                <div className="mt-3 sm:pl-16">
                  <textarea
                    id="contact-message"
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Cuentanos:"
                    className="w-full resize-y bg-white p-4 font-body text-base text-[#111111] placeholder:text-[#8E939D] placeholder:italic focus:outline-2 focus:outline-[#1C1919] sm:text-lg"
                  />
                </div>
              </div>

              {errorMsg && (
                <p role="alert" className="font-body text-base font-semibold text-[#9B1C2E] sm:pl-16">
                  {errorMsg}
                </p>
              )}

              {/* Submit Button */}
              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="font-display inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#E1A140] px-10 py-3 text-xl text-[#111111] shadow-[0_6px_14px_rgba(28,25,25,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 active:scale-95 disabled:cursor-wait disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1919]"
                >
                  <span>{isSubmitting ? 'Enviando...' : 'Enviar'}</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </motion.div>

        {/* Direct Contact Information + Hand Illustration */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_auto]"
        >
          <div>
            <h3 className="font-display text-2xl text-[#111111] sm:text-3xl md:text-[34px]">
              Contactanos:
            </h3>

            <ul className="mt-7 space-y-5">
              <li>
                <a
                  href="tel:+573127943989"
                  className="group inline-flex items-center gap-5 font-display text-xl text-[#111111] transition-transform duration-200 hover:translate-x-1 sm:text-2xl md:text-[26px]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D8B4E2] text-[#1C1919] shadow-sm transition-transform group-hover:scale-105">
                    <Phone className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="tabular-nums">+57 312 7943989</span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:marq.contact16@gmail.com"
                  className="group inline-flex items-center gap-5 font-display text-lg break-all text-[#111111] transition-transform duration-200 hover:translate-x-1 sm:text-2xl md:text-[26px]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#9BB6E6] text-[#1C1919] shadow-sm transition-transform group-hover:scale-105">
                    <Mail className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span>marq.contact16@gmail.com</span>
                </a>
              </li>

              <li className="inline-flex items-center gap-5 font-display text-xl text-[#111111] sm:text-2xl md:text-[26px]">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF6C4F] text-[#1C1919] shadow-sm">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </span>
                <span>Pereira - Colombia</span>
              </li>
            </ul>
          </div>

          <div className="flex justify-center md:justify-end">
            <img
              src="/assets/extracted/contact-hand.png"
              alt="Ilustración gráfica mano MARQ"
              referrerPolicy="no-referrer"
              className="h-auto w-full max-w-[380px] object-contain transition-transform duration-300 hover:scale-[1.03]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
