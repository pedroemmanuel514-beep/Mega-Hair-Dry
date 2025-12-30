import React from 'react';

export const AboutMe: React.FC = () => {
  const imageUrl = "https://i.imgur.com/LHWWwd1.jpeg";

  return (
    <section id="sobre" className="py-24 px-6 bg-brand-bg overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-2/5 relative group">
            <div className="absolute -inset-4 border border-brand-light/30 rounded-3xl -z-10 translate-x-4 translate-y-4 transition-transform group-hover:translate-x-2 group-hover:translate-y-2"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4]">
              <img 
                src={imageUrl} 
                alt="Adriana Soares - Especialista em Mega Hair" 
                className="w-full h-full object-cover grayscale-[0.1] group-hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
          
          <div className="w-full lg:w-3/5 space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl font-bold text-brand-dark italic">Sobre Mim</h2>
              <div className="h-1 w-16 bg-brand-light/60"></div>
            </div>
            
            <div className="space-y-4 text-brand-dark/80 leading-relaxed font-light text-base md:text-lg">
              <p>
                Meu nome é <strong>Adriana Soares</strong> e minha história na área da beleza começou com um sonho e muita vontade de fazer diferente. Sou Cabeleireira especialista em Mega Hair e Alisamentos. Atuo com várias técnicas, sempre buscando resultados que respeitem a individualidade de cada cliente.
              </p>
              
              <p>
                Estou na área da beleza há mais de 25 anos, e nada na minha carreira foi instantâneo. Comecei em um ambiente simples, aprendendo na prática, errando, ajustando e evoluindo. Cada atendimento foi uma oportunidade de crescimento, não apenas técnico, mas humano.
              </p>
              
              <p>
                Mesmo sem grandes recursos no início, sempre tive algo muito claro: entregar o melhor possível com o que eu tinha naquele momento. A confiança das clientes foi sendo construída com transparência, cuidado e resultados reais ao longo dos anos.
              </p>
              
              <p>
                Com o tempo, entendi que crescer exige decisões difíceis, investimento constante em aprendizado e coragem para sair do lugar comum. Hoje, sigo em constante atualização, porque acredito que excelência não é um destino, é um processo diário.
              </p>
            </div>

            <div className="pt-6">
              <a 
                href="http://wa.me/5527999738920"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b-2 border-brand-green pb-1 text-sm font-bold text-brand-dark uppercase tracking-widest hover:text-brand-green transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Agendamento Jacaraípe-ES
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};