
import React, { useRef } from 'react';

const cases = [
  { 
    id: 1, 
    before: "https://i.imgur.com/qYOnEf9.jpeg", 
    after: "https://i.imgur.com/qYOnEf9.jpeg",
    isFull: true 
  },
  { 
    id: 2, 
    before: "https://i.imgur.com/jezTFTU.jpeg", 
    after: "https://i.imgur.com/jezTFTU.jpeg",
    isFull: true 
  },
  { 
    id: 3, 
    before: "https://i.imgur.com/iWAaQur.jpeg", 
    after: "https://i.imgur.com/iWAaQur.jpeg",
    isFull: true 
  },
  { 
    id: 4, 
    before: "https://i.imgur.com/gUfaiR1.jpeg", 
    after: "https://i.imgur.com/gUfaiR1.jpeg",
    isFull: true 
  }
];

export const Gallery: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="transformacoes" className="py-12 bg-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="flex items-end justify-between mb-8">
          <div className="space-y-1">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-dark italic">Transformações Reais</h2>
            <div className="flex items-center gap-2 text-brand-light/60">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Arraste para o lado</span>
              <svg className="w-4 h-4 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
          
          <div className="hidden md:flex gap-2">
            <button 
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border border-zinc-100 flex items-center justify-center text-brand-dark hover:bg-brand-bg transition-all active:scale-90"
              aria-label="Ver anterior"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border border-zinc-100 flex items-center justify-center text-brand-dark hover:bg-brand-bg transition-all active:scale-90"
              aria-label="Ver próximo"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-4 md:gap-8 pb-10 snap-x snap-mandatory no-scrollbar cursor-grab active:cursor-grabbing"
        >
          {cases.map((item) => (
            <div key={item.id} className="w-[85vw] sm:w-[380px] md:w-[450px] flex-shrink-0 snap-center">
              <div className="relative group overflow-hidden rounded-3xl aspect-[4/5] bg-brand-bg shadow-sm border border-zinc-100 transition-all duration-500 hover:shadow-xl">
                {item.isFull ? (
                  <div className="w-full h-full relative">
                    <img 
                      src={item.after} 
                      alt="Transformação Realizada" 
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" 
                      loading="lazy"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-6">
                      <span className="text-white text-[10px] uppercase tracking-widest font-bold bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/30">
                        Resultado Premium
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="flex w-full h-full">
                    <div className="w-1/2 overflow-hidden border-r border-white/20 relative">
                      <img src={item.before} alt="Antes" className="w-full h-full object-cover object-top" loading="lazy" />
                      <span className="absolute bottom-4 left-4 bg-brand-dark/40 backdrop-blur-md text-white text-[10px] uppercase tracking-widest px-2 py-1 rounded">Antes</span>
                    </div>
                    <div className="w-1/2 overflow-hidden relative">
                      <img src={item.after} alt="Depois" className="w-full h-full object-cover object-top" loading="lazy" />
                      <span className="absolute bottom-4 right-4 bg-brand-light/80 backdrop-blur-md text-white text-[10px] uppercase tracking-widest px-2 py-1 rounded">Depois</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          <div className="w-8 flex-shrink-0 md:hidden" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};
