
import React from 'react';

const techniques = [
  {
    name: "Queratina",
    description: "Técnica clássica e versátil, ideal para quem busca durabilidade e um acabamento imperceptível com pequenos pontos de fixação."
  },
  {
    name: "Microlink",
    description: "Método que não utiliza calor ou cola, fixando as mechas com pequenos anéis metálicos revestidos, preservando a saúde dos fios."
  },
  {
    name: "Invisible Hair (Adesivo)",
    description: "A técnica mais moderna e rápida. Fitas adesivas ultra finas que garantem conforto extremo e um preenchimento natural sem volume na raiz."
  }
];

export const Services: React.FC = () => {
  return (
    <section id="tecnicas" className="py-24 px-6 bg-brand-bg">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4 italic">Nossas Técnicas</h2>
          <div className="h-1 w-20 bg-brand-light/40 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {techniques.map((tech, index) => (
            <div 
              key={index} 
              className="bg-white p-10 rounded-3xl border border-zinc-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col items-center text-center group"
            >
              <h3 className="text-xl font-bold text-brand-dark mb-4 uppercase tracking-wider">{tech.name}</h3>
              <p className="text-brand-light/80 font-light leading-relaxed text-sm">
                {tech.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-brand-light text-sm italic font-light">
            * Realizamos avaliação capilar gratuita para identificar a melhor técnica para o seu tipo de fio.
          </p>
        </div>
      </div>
    </section>
  );
};
