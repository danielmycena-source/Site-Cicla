import React from 'react';
import { CiclaLogo } from './CiclaLogo';
import { contactData, contractableSolutions } from '../data/ciclaReformedData';
import { buildWhatsAppUrl, trackConversion } from '../utils/tracking';
import { MessageCircle, Mail, Linkedin, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer
      id="main-footer"
      className="bg-[#220F3B] text-white/80 pt-16 pb-12 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Coluna 1: Marca e Posicionamento */}
          <div className="md:col-span-4 space-y-4">
            <a
              href="#inicio"
              className="inline-block p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AC31C] rounded-lg"
            >
              <CiclaLogo variant="on-dark" height={38} />
            </a>
            <p className="text-xs sm:text-sm text-white/75 max-w-sm leading-relaxed">
              Cicla, fundada em janeiro de 2011. Consultoria especializada em estruturação de coleta seletiva municipal, contratação de cooperativas de catadores, fortalecimento institucional e monitoramento de investimentos sociais.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-2">
              <a
                href={contactData.linkedinCompanyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#0A66C2] text-white font-medium text-xs transition-colors border border-white/15"
              >
                <Linkedin className="w-3.5 h-3.5 fill-current" />
                <span>Cicla no LinkedIn</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>

              <a
                href={contactData.linkedinDanielUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#0A66C2] text-white font-medium text-xs transition-colors border border-white/15"
              >
                <Linkedin className="w-3.5 h-3.5 fill-current" />
                <span>Daniel Carvalho</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            </div>
          </div>

          {/* Coluna 2: Soluções Contratáveis */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Soluções Contratáveis
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {contractableSolutions.map((sol) => (
                <li key={sol.id}>
                  <a
                    href={`#solucao-${sol.id}`}
                    className="hover:text-[#9AC31C] transition-colors flex items-center gap-2"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: sol.accentColor }}
                    />
                    <span>{sol.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3: Navegação & Cases */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Institucional
            </h3>
            <ul className="space-y-2 text-xs text-white/75">
              <li>
                <a href="#para-quem-trabalhamos" className="hover:text-white transition-colors">
                  Para quem trabalhamos
                </a>
              </li>
              <li>
                <a href="#experiencias" className="hover:text-white transition-colors">
                  Cases e resultados
                </a>
              </li>
              <li>
                <a href="#metodologia" className="hover:text-white transition-colors">
                  Metodologia e ODS
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-white transition-colors">
                  Sobre Daniel Carvalho
                </a>
              </li>
              <li>
                <a href="#conversa-inicial" className="hover:text-white transition-colors">
                  Conversa inicial
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 4: Contato Direto */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Contato Direto
            </h3>
            <div className="space-y-2.5 text-xs sm:text-sm">
              <a
                href={buildWhatsAppUrl(contactData.defaultWhatsappMessage, 'footer')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversion('whatsapp_click', {
                    source: 'footer',
                    solution: 'conversa-inicial',
                  })
                }
                className="flex items-center gap-2 text-[#9AC31C] hover:underline font-semibold"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{contactData.phoneDisplay}</span>
              </a>
              <a
                href={contactData.emailUrl}
                className="flex items-center gap-2 text-white/80 hover:text-white break-all"
              >
                <Mail className="w-4 h-4 text-white/60 shrink-0" />
                <span>{contactData.email}</span>
              </a>
              <p className="text-xs text-white/55 pt-1 leading-relaxed">
                {contactData.address}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} Cicla · Fundada em janeiro de 2011. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <a href="#inicio" className="hover:text-white transition-colors">
              Voltar ao topo ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
