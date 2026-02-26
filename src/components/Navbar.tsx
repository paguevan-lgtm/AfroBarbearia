import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-base/80 backdrop-blur-xl border-b border-line py-3' : 'bg-transparent py-5'}`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          <a href="#" className="font-display font-bold text-2xl tracking-tight text-ink">
            Afro<span className="text-copper">.</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 bg-surface/50 backdrop-blur-md px-6 py-2 rounded-full border border-line">
            <a href="#sobre" className="text-sm font-medium text-ink-muted hover:text-ink transition-colors">Sobre</a>
            <a href="#servicos" className="text-sm font-medium text-ink-muted hover:text-ink transition-colors">Serviços</a>
            <a href="#galeria" className="text-sm font-medium text-ink-muted hover:text-ink transition-colors">Galeria</a>
          </div>

          <div className="hidden md:flex flex-col text-right">
            <span className="text-[10px] font-bold tracking-widest text-copper uppercase">Grupo CBL</span>
            <span className="text-[9px] text-ink-muted uppercase tracking-wider">Inovação e Tech</span>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden p-2 text-ink" onClick={() => setIsOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-base flex flex-col p-6"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-display font-bold text-2xl text-ink">Menu</span>
              <button onClick={() => setIsOpen(false)} className="p-2 bg-surface rounded-full text-ink">
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col gap-6 text-3xl font-display font-medium">
              <a href="#sobre" onClick={() => setIsOpen(false)} className="text-ink hover:text-copper transition-colors">Sobre Nós</a>
              <a href="#servicos" onClick={() => setIsOpen(false)} className="text-ink hover:text-copper transition-colors">Serviços</a>
              <a href="#galeria" onClick={() => setIsOpen(false)} className="text-ink hover:text-copper transition-colors">Portfólio</a>
              <a href="#localizacao" onClick={() => setIsOpen(false)} className="text-ink hover:text-copper transition-colors">Localização</a>
            </div>

            <div className="mt-auto pt-8 border-t border-line flex flex-col gap-1">
              <span className="text-xs font-bold tracking-widest text-copper uppercase">Grupo CBL</span>
              <span className="text-[10px] text-ink-muted uppercase tracking-wider">Inovação e Tech</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
