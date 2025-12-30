
/**
 * Utilitário para rastreamento de eventos do Meta Pixel
 */

// Declaração para o TypeScript reconhecer o objeto fbq do Facebook
declare global {
  interface Window {
    fbq: any;
  }
}

/**
 * Dispara o evento de 'Contact' (Contato) quando o usuário clica para ir ao WhatsApp.
 * Isso ajuda a otimizar as campanhas de anúncio para agendamentos reais.
 */
export const trackWhatsAppClick = () => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'Contact', {
      content_name: 'Agendamento WhatsApp',
      content_category: 'Lead',
      value: 0,
      currency: 'BRL'
    });
  }
};
