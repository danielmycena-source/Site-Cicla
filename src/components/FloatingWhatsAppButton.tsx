import React from 'react';
import { contactData } from '../data/ciclaReformedData';
import { buildWhatsAppUrl, trackConversion } from '../utils/tracking';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsAppButton: React.FC = () => {
  return (
    <aside
      aria-label="Atendimento via WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center group"
    >
      <span className="hidden md:inline-block mr-3 bg-white text-[#311853] text-xs font-bold px-3.5 py-2 rounded-xl shadow-lg border border-slate-200/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
        Falar com Daniel pelo WhatsApp
      </span>

      <a
        id="floating-whatsapp-cta"
        href={buildWhatsAppUrl(
          contactData.defaultWhatsappMessage,
          'botao-flutuante'
        )}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackConversion('whatsapp_click', {
            source: 'floating-button',
            solution: 'conversa-inicial',
          })
        }
        aria-label="Falar com Daniel pelo WhatsApp"
        className="w-14 h-14 rounded-full bg-[#9AC31C] hover:bg-[#86aa18] text-[#311853] flex items-center justify-center shadow-2xl shadow-[#9AC31C]/40 transition-all transform hover:scale-110 active:scale-95 relative"
      >
        <span className="absolute inset-0 rounded-full bg-[#9AC31C] opacity-75 animate-ping -z-10 group-hover:hidden" />
        <MessageCircle className="w-7 h-7 fill-current" />
      </a>
    </aside>
  );
};
