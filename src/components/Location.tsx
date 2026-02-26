import { motion } from 'motion/react';
import { MapPin, Clock } from 'lucide-react';

export function Location() {
  return (
    <section id="localizacao" className="py-10 px-4 md:px-8 max-w-7xl mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-surface rounded-[2rem] md:rounded-[3rem] border border-line overflow-hidden flex flex-col lg:flex-row shadow-2xl shadow-black/50"
      >
        
        <div className="p-8 md:p-12 lg:w-1/2 flex flex-col justify-center gap-10">
          <div>
            <h2 className="font-display text-3xl md:text-5xl font-semibold mb-3">Onde estamos</h2>
            <p className="text-ink-muted font-light">Venha conhecer nosso espaço.</p>
          </div>

          <div className="flex flex-col gap-8">
            <div className="flex gap-5">
              <div className="w-14 h-14 rounded-2xl bg-base border border-line flex items-center justify-center shrink-0 text-copper shadow-inner">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-medium mb-1 text-lg">Endereço</h3>
                <p className="text-ink-muted text-sm font-light leading-relaxed">Av. José Cesário Pereira Filho, 520<br/>Vera Cruz, Mongaguá - SP</p>
              </div>
            </div>

            <div className="flex gap-5">
              <div className="w-14 h-14 rounded-2xl bg-base border border-line flex items-center justify-center shrink-0 text-copper shadow-inner">
                <Clock size={24} />
              </div>
              <div className="w-full">
                <h3 className="font-medium mb-3 text-lg">Horários</h3>
                <div className="flex flex-col gap-3 text-sm font-light text-ink-muted">
                  <div className="flex justify-between border-b border-line pb-2">
                    <span>Terça a Quinta</span>
                    <span>09:00 - 19:00</span>
                  </div>
                  <div className="flex justify-between border-b border-line pb-2 text-ink font-medium">
                    <span>Sexta e Sábado</span>
                    <span>09:00 - 20:00</span>
                  </div>
                  <div className="flex justify-between pt-1 opacity-50">
                    <span>Dom e Seg</span>
                    <span>Fechado</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 h-[350px] lg:h-auto relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3643.088365111111!2d-46.6222222!3d-24.0944444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDA1JzQwLjAiUyA0NsKwMzcnMjAuMCJX!5e0!3m2!1spt-BR!2sbr!4v1620000000000!5m2!1spt-BR!2sbr"
            width="100%"
            height="100%"
            style={{ border: 0, position: 'absolute', inset: 0, filter: 'grayscale(100%) opacity(0.8)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

      </motion.div>
    </section>
  );
}
