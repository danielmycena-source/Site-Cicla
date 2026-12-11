import React from 'react';
import { brandPalette, contactData, heroCredentials } from '../data/ciclaReformedData';
import { buildWhatsAppUrl, trackConversion } from '../utils/tracking';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section
      id="inicio"
      className="relative bg-[#311853] text-white pt-28 pb-20 md:pt-36 md:pb-24 overflow-hidden"
    >
      {/* Elementos decorativos da paleta oficial */}
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ backgroundColor: brandPalette.pink }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ backgroundColor: brandPalette.green }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Coluna Principal: Oferta em Destaque na Primeira Dobra */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/90 text-xs sm:text-sm font-semibold backdrop-blur-sm">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: brandPalette.green }}
              />
              <span className="text-[#9AC31C] font-bold">Cicla</span>
              <span className="text-white/40">·</span>
              <span className="text-white/85">Consultoria em Economia Circular</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[48px] font-extrabold tracking-tight leading-[1.12] text-white">
              Plano para{' '}
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage: `linear-gradient(135deg, #FFFFFF 15%, ${brandPalette.green} 100%)`,
                }}
              >
                Contratação Municipal de Cooperativas de Catadores
              </span>
            </h1>

            <p className="text-base sm:text-lg text-white/90 font-normal leading-relaxed max-w-2xl">
              Ajudamos prefeituras e consórcios a calcular o custo da coleta e da triagem e a elaborar um plano de trabalho para contratar e remunerar cooperativas e associações de catadores.
            </p>

            {/* Botões principais lado a lado */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <a
                id="hero-cta-conversa"
                href="#conversa-inicial"
                className="inline-flex items-center justify-center gap-2.5 bg-[#9AC31C] hover:bg-[#86aa18] text-[#311853] font-extrabold text-sm sm:text-base px-6 py-4 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5 active:scale-95"
              >
                <Calendar className="w-4 h-4 text-[#311853] shrink-0" />
                <span>Solicite uma conversa inicial</span>
              </a>

              <a
                id="hero-cta-whatsapp"
                href={buildWhatsAppUrl(contactData.defaultWhatsappMessage, 'hero')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversion('whatsapp_click', {
                    source: 'hero',
                    solution: 'conversa-inicial',
                  })
                }
                className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/15 text-white font-bold text-sm sm:text-base px-6 py-4 rounded-xl border border-white/25 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#9AC31C] shrink-0" />
                <span>Falar no WhatsApp</span>
              </a>
            </div>

            {/* Link para as demais soluções */}
            <div className="pt-1">
              <a
                id="hero-link-outras-solucoes"
                href="#solucoes"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/85 hover:text-[#9AC31C] transition-colors group"
              >
                <span>Ver todas as soluções da Cicla</span>
                <ArrowRight className="w-4 h-4 text-[#9AC31C] group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Coluna Direita: Credenciais Resumidas (sem formulário ocupando a primeira tela) */}
          <div className="lg:col-span-5">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 shadow-2xl">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#9AC31C] mb-4">
                <ShieldCheck className="w-4 h-4" />
                <span>Credenciais Comprovadas</span>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-white mb-5 leading-snug">
                Experiência prática em políticas públicas, empresas e organizações de catadores
              </h2>

              <ul className="space-y-3.5">
                {heroCredentials.map((credential) => (
                  <li key={credential} className="flex items-start gap-3 text-sm text-white/90 leading-snug">
                    <CheckCircle2 className="w-4 h-4 text-[#9AC31C] shrink-0 mt-0.5" />
                    <span>{credential}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs text-white/75">
                <span>Catadores como protagonistas</span>
                <a
                  href="#experiencias"
                  className="text-[#9AC31C] hover:underline font-bold inline-flex items-center gap-1"
                >
                  <span>Ver cases realizados</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
