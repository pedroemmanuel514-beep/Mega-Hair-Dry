
import React from 'react';

export const Location: React.FC = () => {
  const address = "R. Jupira, 421 - Jardim Atlântico";
  const city = "Serra - ES, 29175-255";
  const fullAddress = "R. Jupira, 421 - Jardim Atlântico, Serra - ES, 29175-255";
  const googleMapsUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3744.52445851412!2d-40.2599727!3d-20.2185579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xb818788c034a7d%3A0xe54955c4d68246a4!2sR.%20Jupira%2C%20421%20-%20Jardim%20Atl%C3%A2ntico%2C%20Serra%20-%20ES%2C%2029175-255!5e0!3m2!1spt-BR!2sbr!4v1710000000000!5m2!1spt-BR!2sbr";
  const shareLink = "https://www.google.com/maps/dir//R.+Jupira,+421+-+Jardim+Atl%C3%A2ntico,+Serra+-+ES,+29175-255";

  return (
    <section id="localizacao" className="py-20 px-6 bg-white">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-dark mb-4">Onde estamos</h2>
          {/* SEO Optimized Address Text */}
          <address className="not-italic text-brand-light text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Estamos localizados na <span className="font-semibold text-brand-dark">{fullAddress}</span>. 
            Venha nos visitar e transformar seu visual!
          </address>
        </div>
        
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-zinc-100 bg-brand-bg">
          {/* Map Embed */}
          <div className="w-full h-[400px] md:h-[500px]">
            <iframe
              src={googleMapsUrl}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(0.3) contrast(1.1)' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Dry Mega Hair"
            ></iframe>
          </div>

          {/* Address Card */}
          <div className="absolute bottom-4 left-4 right-4 md:left-8 md:bottom-8 md:w-[400px] bg-white rounded-2xl p-6 shadow-2xl z-10 border border-zinc-100">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-brand-bg flex items-center justify-center text-brand-light">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-brand-dark font-bold text-lg mb-1">{address}</h3>
                <p className="text-brand-light text-sm font-light mb-5">{city}</p>
                
                <a 
                  href={shareLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-2.5 border border-zinc-100 rounded-lg text-sm font-semibold text-brand-dark hover:bg-brand-bg transition-all shadow-sm w-full justify-center md:w-auto"
                >
                  <svg className="w-5 h-5 text-brand-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A2 2 0 013 15.382V6m0 0l5.447 2.724a2 2 0 001.789 0L15.651 5.382a2 2 0 011.789 0L21 8m-9 12V6" />
                  </svg>
                  Ver rotas no Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
