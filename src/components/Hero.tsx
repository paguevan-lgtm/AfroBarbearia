import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-[85vh] md:min-h-screen flex items-end pb-12 md:pb-32 pt-32 px-4 md:px-8 overflow-hidden rounded-b-[2rem] md:rounded-b-[3rem]">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          src="https://i.imgur.com/48pg3rn.png"
          alt="Barbearia"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base via-base/60 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-surface/50 backdrop-blur-md border border-line px-4 py-2 rounded-full w-fit"
        >
          <MapPin size={14} className="text-copper" />
          <span className="text-xs font-medium text-ink-muted">Mongaguá, SP</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold leading-[1.1] text-ink tracking-tight"
        >
          Sua identidade <br />
          <span className="text-copper">em destaque.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg text-ink-muted max-w-md font-light"
        >
          Desde 2018 elevando a autoestima através do corte perfeito. Uma experiência premium focada em você.
        </motion.p>
      </div>
    </section>
  );
}
