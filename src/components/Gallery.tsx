import { motion } from 'motion/react';

export function Gallery() {
  const images = [
    'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=800&auto=format&fit=crop',
  ];

  return (
    <section id="galeria" className="py-10 pl-4 md:pl-8 overflow-hidden w-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-10 pr-4 md:pr-8 max-w-7xl mx-auto"
      >
        <h2 className="font-display text-3xl md:text-5xl font-semibold mb-3">Portfólio</h2>
        <p className="text-ink-muted font-light">Deslize para ver nossos trabalhos.</p>
      </motion.div>

      <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-8 snap-x snap-mandatory pr-4 md:pr-8">
        {images.map((src, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="w-[280px] md:w-[400px] h-[380px] md:h-[500px] shrink-0 snap-center rounded-[2rem] overflow-hidden relative border border-line"
          >
            <img 
              src={src} 
              alt="Corte" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-base/80 to-transparent opacity-0 hover:opacity-100 transition-opacity" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
