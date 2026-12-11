import React from 'react';
import { brandPalette, contactData } from '../data/ciclaReformedData';
import { CiclaLogo } from './CiclaLogo';
import { buildWhatsAppUrl, trackConversion } from '../utils/tracking';
import {
  CheckCircle2,
  MessageCircle,
  Linkedin,
  ExternalLink,
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  const [avatarError, setAvatarError] = React.useState(false);

  return (
    <section
      id="sobre"
      className="py-20 md:py-24 bg-[#FAFAFA] text-[#575756] relative overflow-hidden border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Card de Identificação de Daniel Carvalho */}
          <div className="lg:col-span-5">
            <div className="bg-[#311853] text-white rounded-3xl p-8 relative overflow-hidden shadow-2xl border border-white/10">
              <div
                className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-20 blur-3xl pointer-events-none"
                style={{ backgroundColor: brandPalette.green }}
              />

              <div className="mb-6">
                <CiclaLogo variant="on-dark" height={38} />
              </div>

              <div className="relative mb-5">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-tr from-[#9AC31C] to-[#E5006B] p-1 shadow-lg overflow-hidden">
                  {contactData.photoUrl && !avatarError ? (
                    <img
                      src={contactData.photoUrl}
                      alt="Daniel Carvalho, fundador da Cicla"
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarError(true)}
                      className="w-full h-full object-cover object-top rounded-[14px]"
                    />
                  ) : (
                    <div className="w-full h-full rounded-[14px] bg-[#220F3B] flex items-center justify-center text-white text-3xl font-extrabold tracking-tight">
                      DC
                    </div>
                  )}
                </div>
                <span className="inline-block mt-3 bg-[#9AC31C] text-[#311853] text-[11px] font-extrabold px-2.5 py-0.5 rounded-full shadow">
                  Atuação com catadores desde 2003
                </span>
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest text-[#9AC31C] font-bold block mb-1">
                  Fundador & Consultor Especialista
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Daniel Carvalho
                </h2>
                <p className="text-sm text-white/80 mt-1.5 leading-snug">
                  Fundador da Cicla (janeiro de 2011) · Mais de duas décadas de experiência com catadores e organizações de materiais recicláveis.
                </p>
              </div>

              <div className="w-full h-px bg-white/15 my-6" />

              <div className="space-y-2.5">
                <a
                  href={buildWhatsAppUrl(contactData.defaultWhatsappMessage, 'sobre-daniel')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversion('whatsapp_click', {
                      source: 'about-daniel-card',
                      solution: 'conversa-inicial',
                    })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#9AC31C] hover:bg-[#86aa18] text-[#311853] font-bold text-sm py-3 px-5 rounded-xl transition-all shadow hover:shadow-md"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Falar com Daniel pelo WhatsApp</span>
                </a>

                <a
                  href={contactData.linkedinDanielUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0A66C2] hover:bg-[#084e96] text-white font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-xl transition-all shadow-sm border border-white/20 group"
                >
                  <Linkedin className="w-4 h-4 text-white fill-current" />
                  <span>LinkedIn de Daniel Carvalho</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80 group-hover:translate-x-0.5 transition-transform" />
                </a>

                <a
                  href={contactData.linkedinCompanyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white/90 font-medium text-xs py-2 px-3 rounded-lg transition-colors border border-white/10 group"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#9AC31C] fill-current" />
                  <span>Página da Cicla no LinkedIn</span>
                  <ExternalLink className="w-3 h-3 opacity-70 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Biografia Objetiva e Trajetória Institucional */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#311853]/5 border border-[#311853]/10 text-[#311853] text-xs font-bold uppercase tracking-wider">
              Sobre Daniel Carvalho e a Cicla
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#311853] tracking-tight leading-tight">
              Conhecimento técnico, gestão pública e vivência prática no chão dos galpões.
            </h2>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              <strong>Daniel Carvalho</strong> atua com catadores, associações e cooperativas de materiais recicláveis desde <strong>2003</strong>, somando mais de duas décadas de experiência no setor. Entre 2007 e 2009, coordenou a implantação do <strong>Projeto EcoCidadão em Curitiba</strong>, articulando infraestrutura, gestão pública e inclusão socioprodutiva.
            </p>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Em <strong>janeiro de 2011</strong>, fundou a <strong>Cicla</strong>, consultoria especializada no desenvolvimento institucional de organizações de catadores, no planejamento de programas municipais de coleta seletiva e no monitoramento de investimentos sociais privados. Com atuação em projetos de abrangência nacional, a Cicla combina rigor técnico e capacidade de articulação entre empresas, poder público e organizações de catadores.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#41B6C0] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-bold text-[#311853] uppercase">
                    Daniel Carvalho · Desde 2003
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Mais de duas décadas de experiência direta em coleta seletiva, gestão pública e organizações de catadores.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#9AC31C] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-bold text-[#311853] uppercase">
                    Cicla · Janeiro de 2011
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Consultoria estruturada com metodologia própria e mais de 300 organizações acompanhadas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
