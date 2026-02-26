import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-surface border-t border-line mt-10 rounded-t-[2rem] md:rounded-t-[3rem] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 flex flex-col items-center text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl md:text-6xl font-semibold mb-8 leading-tight"
        >
          Pronto para renovar <br /> seu visual?
        </motion.h2>
        
        <motion.a
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          href="https://wa.me/5513996629273?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20quero%20agendar%20um%20hor%C3%A1rio."
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex bg-copper text-base font-semibold px-10 py-5 rounded-2xl hover:scale-105 transition-transform shadow-xl shadow-copper/20"
        >
          Agendar Horário
        </motion.a>
      </div>

      <div className="border-t border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-display font-bold text-2xl tracking-tight">Afro<span className="text-copper">.</span></span>
            <p className="text-ink-muted text-sm font-light">&copy; {new Date().getFullYear()} Todos os direitos reservados.</p>
          </div>

          <div className="flex flex-col items-center md:items-center gap-1">
            <span className="text-[10px] font-bold tracking-widest text-copper uppercase">Grupo CBL</span>
            <span className="text-[10px] text-ink-muted uppercase tracking-wider">Inovação e Tech</span>
          </div>

          <a href="https://www.instagram.com/barbeiro_afro_013" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-base border border-line flex items-center justify-center text-ink-muted hover:text-copper transition-colors">
            <Instagram size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
