import React, { useState } from 'react';
import { brandPalette, contactData } from '../data/ciclaReformedData';
import { QuickDiagnosisForm } from './QuickDiagnosisForm';
import { buildWhatsAppUrl, trackConversion } from '../utils/tracking';
import {
  MessageCircle,
  Mail,
  MapPin,
  Check,
  Copy,
  ShieldCheck,
  ExternalLink,
  Linkedin,
  Calendar,
} from 'lucide-react';

interface ContactSectionProps {
  selectedSubject: string;
  subjectSelectionKey: number;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedSubject,
  subjectSelectionKey,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section
      id="conversa-inicial"
      className="py-20 md:py-24 bg-[#311853] text-white relative overflow-hidden"
    >
      <div
        className="absolute top-0 right-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ backgroundColor: brandPalette.pink }}
      />
      <div
        className="absolute bottom-0 left-10 w-96 h-96 rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ backgroundColor: brandPalette.green }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/90 text-xs font-semibold uppercase tracking-wider mb-4 backdrop-blur-sm">
            <Calendar className="w-3.5 h-3.5 text-[#9AC31C]" />
            <span>Contato Comercial</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Solicite uma conversa inicial
          </h2>

          <p className="text-sm sm:text-lg text-white/80 leading-relaxed">
            Em uma conversa de até 30 minutos, vamos conhecer o desafio da sua organização, identificar possíveis caminhos e avaliar como a Cicla poderá contribuir.
          </p>
        </div>

        <div
          id="contato"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          {/* Informações de Contato Direto */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-7 sm:p-8 border border-white/15 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-6">
                Canais diretos da Cicla
              </h3>

              <div className="space-y-5 text-sm">
                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#9AC31C] text-[#311853] flex items-center justify-center shrink-0 shadow">
                    <MessageCircle className="w-5 h-5 fill-current" />
                  </div>
                  <div className="flex-grow">
                    <span className="text-xs text-white/65 uppercase tracking-wider block mb-0.5">
                      WhatsApp · Daniel Carvalho
                    </span>
                    <a
                      href={buildWhatsAppUrl(
                        contactData.defaultWhatsappMessage,
                        'secao-contato'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversion('whatsapp_click', {
                          source: 'contact-card',
                          solution: 'conversa-inicial',
                        })
                      }
                      className="text-base font-bold text-[#9AC31C] hover:underline block"
                    >
                      {contactData.phoneDisplay}
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        contactData.defaultWhatsappMessage,
                        'secao-contato-label'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversion('whatsapp_click', {
                          source: 'contact-card-link',
                          solution: 'conversa-inicial',
                        })
                      }
                      className="text-xs text-white/80 hover:text-[#9AC31C] inline-block mt-0.5 transition-colors"
                    >
                      Falar no WhatsApp
                    </a>
                  </div>
                </div>

                {/* E-mail */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0 border border-white/10">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <span className="text-xs text-white/65 uppercase tracking-wider block mb-0.5">
                      E-mail
                    </span>
                    <a
                      href={contactData.emailUrl}
                      className="text-sm sm:text-base font-semibold text-white hover:text-[#9AC31C] transition-colors break-all"
                    >
                      {contactData.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="text-white/65 hover:text-white p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors shrink-0"
                    title="Copiar e-mail"
                    aria-label="Copiar endereço de e-mail"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-[#9AC31C]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Localização / Atuação */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0 border border-white/10">
                    <MapPin className="w-5 h-5 text-[#41B6C0]" />
                  </div>
                  <div>
                    <span className="text-xs text-white/65 uppercase tracking-wider block mb-0.5">
                      Atuação
                    </span>
                    <p className="text-sm text-white/90 font-medium">
                      {contactData.address}
                    </p>
                  </div>
                </div>

                {/* LinkedIn Daniel Carvalho */}
                <div className="flex items-start gap-4 pt-3 border-t border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-[#0A66C2]/25 text-white flex items-center justify-center shrink-0 border border-[#0A66C2]/40">
                    <Linkedin className="w-5 h-5 fill-current" />
                  </div>
                  <div className="flex-grow">
                    <span className="text-xs text-white/65 uppercase tracking-wider block mb-0.5">
                      LinkedIn · Daniel Carvalho
                    </span>
                    <a
                      href={contactData.linkedinDanielUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-white hover:text-[#9AC31C] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>linkedin.com/in/daniel-cicla</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                    </a>
                  </div>
                </div>

                {/* LinkedIn Cicla */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0A66C2]/25 text-white flex items-center justify-center shrink-0 border border-[#0A66C2]/40">
                    <Linkedin className="w-5 h-5 fill-current" />
                  </div>
                  <div className="flex-grow">
                    <span className="text-xs text-white/65 uppercase tracking-wider block mb-0.5">
                      LinkedIn · Cicla
                    </span>
                    <a
                      href={contactData.linkedinCompanyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-white hover:text-[#9AC31C] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>linkedin.com/company/cicla-brasil/</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs text-white/75">
                  <ShieldCheck className="w-4 h-4 text-[#9AC31C]" />
                  <span>Atendimento direto e sigiloso em conformidade com a LGPD</span>
                </div>
              </div>
            </div>

            {/* Card resumido Daniel Carvalho */}
            <div className="bg-white/5 rounded-2xl p-5 border border-white/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#9AC31C] to-[#E5006B] p-0.5 shrink-0 overflow-hidden">
                  {contactData.photoUrl && !avatarError ? (
                    <img
                      src={contactData.photoUrl}
                      alt={contactData.name}
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarError(true)}
                      className="w-full h-full object-cover object-top rounded-[10px]"
                    />
                  ) : (
                    <div className="w-full h-full rounded-[10px] bg-[#220F3B] flex items-center justify-center text-white font-bold text-base">
                      DC
                    </div>
                  )}
                </div>
                <div className="text-xs">
                  <strong className="text-white block text-sm font-bold mb-0.5">
                    Daniel Carvalho
                  </strong>
                  <p className="text-white/70">
                    Consultoria em coleta seletiva e organizações de catadores desde 2003
                  </p>
                </div>
              </div>
              <a
                href={contactData.linkedinDanielUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0A66C2]/25 hover:bg-[#0A66C2]/40 text-white font-semibold text-xs border border-[#0A66C2]/50 transition-colors"
                title="Acessar LinkedIn"
              >
                <Linkedin className="w-3.5 h-3.5 fill-current" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>
            </div>
          </div>

          {/* Formulário Solicite uma Conversa Inicial */}
          <div className="lg:col-span-7">
            <QuickDiagnosisForm
              selectedSubject={selectedSubject}
              subjectSelectionKey={subjectSelectionKey}
              sourceContext="conversa-inicial"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
