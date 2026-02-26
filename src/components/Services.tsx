import { motion } from 'motion/react';

export function Services() {
  const services = [
    { name: 'Corte Masculino', price: 'R$ 35', desc: 'Corte tradicional com tesoura ou máquina, finalizado com pomada.' },
    { name: 'Corte Afro Especializado', price: 'R$ 45', desc: 'Técnicas exclusivas para cabelos crespos e cacheados.' },
    { name: 'Degradê (Fade)', price: 'R$ 40', desc: 'Transição suave e impecável, com acabamento navalhado.' },
    { name: 'Barba', price: 'R$ 30', desc: 'Alinhamento, hidratação e toalha quente relaxante.' },
    { name: 'Acabamento', price: 'R$ 15', desc: 'Limpeza e alinhamento dos contornos.' },
    { name: 'Sobrancelha', price: 'R$ 15', desc: 'Design masculino na navalha.' },
  ];

  return (
    <section id="servicos" className="py-10 px-4 md:px-8 max-w-7xl mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
      >
        <div>
          <h2 className="font-display text-3xl md:text-5xl font-semibold mb-3">Serviços</h2>
          <p className="text-ink-muted font-light">Excelência em cada detalhe do seu visual.</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="bg-surface p-6 rounded-[2rem] border border-line flex flex-col justify-between gap-4 active:scale-[0.98] transition-transform"
          >
            <div className="flex justify-between items-start gap-4">
              <h3 className="font-display text-xl font-medium text-ink">{service.name}</h3>
              <span className="text-copper font-medium whitespace-nowrap bg-copper/10 px-3 py-1 rounded-full text-sm border border-copper/20">
                {service.price}
              </span>
            </div>
            <p className="text-ink-muted font-light text-sm">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
