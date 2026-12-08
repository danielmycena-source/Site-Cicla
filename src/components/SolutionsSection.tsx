import React from 'react';
import { contractableSolutions } from '../data/ciclaReformedData';
import { AudienceProfile } from '../types/cicla';
import { buildWhatsAppUrl, trackConversion } from '../utils/tracking';
import {
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Calendar,
  Briefcase,
} from 'lucide-react';

interface SolutionsSectionProps {
  onSelectSolutionForForm?: (profile: AudienceProfile, solutionTitle: string) => void;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({
  onSelectSolutionForForm,
}) => {
  return (
    <section
      id="solucoes"
      className="py-20 md:py-24 bg-[#FAFAFA] text-[#575756] border-b border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#311853]/5 border border-[#311853]/15 text-[#311853] text-xs font-extrabold uppercase tracking-wider mb-3">
            <Briefcase className="w-3.5 h-3.5 text-[#9AC31C]" />
            <span>Soluções Contratáveis</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#311853] tracking-tight leading-tight mb-3">
            Consultoria estruturada em quatro soluções claras para contratar
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Cada projeto da Cicla é organizado com escopo definido, entregáveis objetivos e indicadores de acompanhamento para prefeituras, empresas, institutos e cooperativas de catadores.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {contractableSolutions.map((solution) => {
            const whatsappHref = buildWhatsAppUrl(
              solution.whatsappMessage,
              `solucao-${solution.id}`
            );

            return (
              <article
                key={solution.id}
                id={`solucao-${solution.id}`}
                className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between relative overflow-hidden"
              >
                {/* Barra superior de cor */}
                <div
                  className="absolute top-0 left-0 right-0 h-2"
                  style={{ backgroundColor: solution.accentColor }}
                />

                <div>
                  {/* Cabeçalho da Solução */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: `${solution.accentColor}18`,
                        color:
                          solution.accentColor === '#9AC31C'
                            ? '#311853'
                            : solution.accentColor,
                      }}
                    >
                      {solution.number}
                    </span>
                    <span className="text-xs font-semibold text-slate-600">
                      Público: <strong className="text-[#311853]">{solution.targetAudience}</strong>
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#311853] mb-5 leading-snug">
                    {solution.title}
                  </h3>

                  {/* Blocos Problemas vs Entregas */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/70">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2.5 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-[#E5006B]" />
                        <span>Problemas atendidos</span>
                      </h4>
                      <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
                        {solution.problemsSolved.map((problem) => (
                          <li key={problem} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0" />
                            <span>{problem}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className="rounded-2xl p-4 border border-slate-200/70"
                      style={{ backgroundColor: solution.bgTint }}
                    >
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#311853] mb-2.5 flex items-center gap-1.5">
                        <CheckCircle2
                          className="w-3.5 h-3.5"
                          style={{
                            color:
                              solution.accentColor === '#9AC31C'
                                ? '#311853'
                                : solution.accentColor,
                          }}
                        />
                        <span>Entregas possíveis</span>
                      </h4>
                      <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                        {solution.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2
                              className="w-3.5 h-3.5 shrink-0 mt-0.5"
                              style={{
                                color:
                                  solution.accentColor === '#9AC31C'
                                    ? '#311853'
                                    : solution.accentColor,
                              }}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {solution.id === 'monitoramento-investimentos' && (
                    <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2.5 mb-5 leading-relaxed">
                      <strong>Escopo do serviço:</strong> acompanhamento exclusivo de projetos sociais, indicadores produtivos e desenvolvimento institucional de organizações de catadores.
                    </p>
                  )}
                </div>

                {/* CTAs da Solução */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackConversion('solution_cta_click', {
                        solution: solution.id,
                        channel: 'whatsapp',
                      });
                      trackConversion('whatsapp_click', {
                        source: `solution-${solution.id}`,
                        solution: solution.id,
                      });
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 font-extrabold text-xs sm:text-sm px-4 py-3.5 rounded-xl shadow-sm transition-all hover:opacity-95 active:scale-[0.99] text-center"
                    style={{
                      backgroundColor:
                        solution.accentColor === '#9AC31C'
                          ? '#9AC31C'
                          : solution.accentColor,
                      color:
                        solution.accentColor === '#9AC31C' ? '#311853' : '#FFFFFF',
                    }}
                  >
                    <MessageCircle className="w-4 h-4 fill-current shrink-0" />
                    <span>{solution.ctaText}</span>
                  </a>

                  {onSelectSolutionForForm && (
                    <a
                      href="#conversa-inicial"
                      onClick={() => {
                        trackConversion('solution_cta_click', {
                          solution: solution.id,
                          channel: 'evaluation-form',
                        });
                        onSelectSolutionForForm(
                          solution.preselectedProfile,
                          solution.title
                        );
                      }}
                      className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#311853] hover:bg-slate-100 px-3.5 py-3.5 rounded-xl border border-slate-200 transition-colors shrink-0"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Agendar no formulário</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
