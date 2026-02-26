import { motion } from 'motion/react';
import { Calendar } from 'lucide-react';

export function MobileBottomBar() {
  return (
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200, damping: 20 }}
      className="fixed bottom-0 left-0 right-0 p-4 bg-surface/80 backdrop-blur-xl border-t border-line md:hidden z-50"
    >
      <a
        href="https://wa.me/5513996629273?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20quero%20agendar%20um%20hor%C3%A1rio."
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full bg-copper text-base font-semibold py-4 rounded-2xl active:scale-95 transition-transform shadow-lg shadow-copper/20"
      >
        <Calendar size={20} />
        Agendar Horário
      </a>
    </motion.div>
  );
}
