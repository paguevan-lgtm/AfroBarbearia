import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export function Testimonials() {
  const reviews = [
    { name: 'Lucas Silva', text: 'Melhor corte da região. O atendimento é sensacional e o ambiente muito profissional.' },
    { name: 'Marcos Oliveira', text: 'Sempre saio com a autoestima lá em cima. O corte afro é impecável.' },
    { name: 'Rafael Costa', text: 'Ambiente top, resenha boa e o degradê mais limpo que já fiz.' },
  ];

  return (
    <section className="py-10 px-4 md:px-8 max-w-7xl mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center"
      >
        <h2 className="font-display text-3xl md:text-5xl font-semibold mb-3">Avaliações</h2>
        <p className="text-ink-muted font-light">Quem corta aqui, sempre volta.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {reviews.map((rev, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="bg-surface p-8 rounded-[2rem] border border-line flex flex-col gap-6"
          >
            <div className="flex gap-1 text-copper">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="text-ink-muted font-light italic flex-grow text-lg leading-relaxed">"{rev.text}"</p>
            <div className="flex items-center gap-4 pt-6 border-t border-line">
              <div className="w-12 h-12 rounded-full bg-base border border-line flex items-center justify-center font-display font-medium text-copper text-lg">
                {rev.name.charAt(0)}
              </div>
              <span className="font-medium">{rev.name}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
