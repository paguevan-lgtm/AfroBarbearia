import { motion } from 'motion/react';
import { Scissors, Star, ShieldCheck } from 'lucide-react';

export function About() {
  const features = [
    { icon: <Scissors size={24} />, title: 'Especialista Afro', desc: 'Técnicas avançadas para valorizar a textura natural do seu cabelo.' },
    { icon: <Star size={24} />, title: 'Experiência Premium', desc: 'Ambiente climatizado, atendimento exclusivo e produtos de alta qualidade.' },
    { icon: <ShieldCheck size={24} />, title: 'Confiança', desc: 'Profissionalismo desde 2018. Quem corta aqui, sempre volta.' },
  ];

  return (
    <section id="sobre" className="pt-10 pb-10 px-4 md:px-8 max-w-7xl mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <h2 className="font-display text-3xl md:text-5xl font-semibold mb-4">Mais que um corte.</h2>
        <p className="text-ink-muted font-light max-w-2xl text-lg">
          Nosso espaço foi desenhado para oferecer conforto e excelência. Cada detalhe é pensado para que você saia com a autoestima renovada.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {features.map((feat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="bg-surface p-6 md:p-8 rounded-[2rem] border border-line flex flex-col gap-4"
          >
            <div className="w-14 h-14 bg-base rounded-2xl flex items-center justify-center text-copper border border-line shadow-inner">
              {feat.icon}
            </div>
            <h3 className="font-display text-xl font-medium text-ink mt-2">{feat.title}</h3>
            <p className="text-ink-muted font-light text-sm leading-relaxed">{feat.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
