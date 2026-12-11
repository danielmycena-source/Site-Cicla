import React from 'react';
import { caseStudies, authorizedTestimonials, contactData } from '../data/ciclaReformedData';
import { buildWhatsAppUrl, trackConversion } from '../utils/tracking';
import { Building2, Factory, Award, MessageCircle, Layers, Quote } from 'lucide-react';

export const ExperienciasSection: React.FC = () => {
  const verifiedAuthorizedQuotes = authorizedTestimonials.filter(
    (item) => item.authorized && item.name && item.role && item.organization
  );

  return (
    <section
      id="experiencias"
      className="py-20 md:py-24 bg-[#F8F9FA] text-[#575756] border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Cabeçalho */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#311853]/5 border border-[#311853]/10 text-[#311853] text-xs font-extrabold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5 text-[#9AC31C]" />
            <span>Cases e Resultados</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#311853] tracking-tight mb-3">
            Experiências e resultados comprovados em campo
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Projetos realizados com prefeituras e grandes programas empresariais que consolidam a metodologia da Cicla, fundada em janeiro de 2011, e a trajetória de Daniel Carvalho desde 2003.
          </p>
        </div>

        {/* Grid dos 3 Cases Estruturados */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mb-12">
          {caseStudies.map((item) => {
            const isPref = item.category === 'Prefeituras';
            const accentColor = isPref
              ? item.id === 'case-sp-coopera'
                ? '#41B6C0'
                : '#311853'
              : '#E5006B';
            const Icon = isPref ? Building2 : Factory;

            return (
              <article
                key={item.id}
                className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-2"
                  style={{ backgroundColor: accentColor }}
                />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: `${accentColor}15`,
                        color: accentColor,
                      }}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.category}</span>
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#311853] mb-1 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 mb-5">
                    {item.clientOrProgram}
                  </p>

                  <dl className="space-y-3 text-xs leading-relaxed text-slate-600">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <dt className="text-[#311853] font-bold mb-0.5">
                        Contexto e problema
                      </dt>
                      <dd>{item.contextAndProblem}</dd>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <dt className="text-[#311853] font-bold mb-0.5">
                        Atuação realizada
                      </dt>
                      <dd>{item.actionPerformed}</dd>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <dt className="text-[#311853] font-bold mb-0.5">
                        Escala do projeto
                      </dt>
                      <dd className="font-semibold text-slate-700">
                        {item.projectScale}
                      </dd>
                    </div>

                    <div
                      className="p-3 rounded-xl border"
                      style={{
                        backgroundColor: `${accentColor}0D`,
                        borderColor: `${accentColor}25`,
                        color: '#311853',
                      }}
                    >
                      <dt className="font-bold mb-0.5 text-[#311853]">
                        Resultados alcançados
                      </dt>
                      <dd>{item.achievedResults}</dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-4 mt-5 border-t border-slate-100">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-2">
                    <Layers className="w-3.5 h-3.5 text-[#311853]" />
                    <span>Relação com as soluções atuais</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.relatedSolutions.map((sol) => (
                      <span
                        key={sol}
                        className="text-[11px] font-semibold bg-slate-100 text-[#311853] px-2.5 py-1 rounded-lg"
                      >
                        {sol}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bloco preparado para depoimentos autorizados futuros (exibido somente quando houver autorização formal) */}
        {verifiedAuthorizedQuotes.length > 0 && (
          <div className="mb-12">
            <h3 className="text-xl font-extrabold text-[#311853] mb-6">
              Depoimentos autorizados
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {verifiedAuthorizedQuotes.map((quote) => (
                <blockquote
                  key={quote.id}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <Quote className="w-5 h-5 text-[#9AC31C] mb-3" />
                    <p className="text-sm text-slate-700 italic leading-relaxed mb-4">
                      “{quote.authorizedQuote}”
                    </p>
                  </div>
                  <footer className="flex items-center gap-3 pt-3 border-t border-slate-100">
                    {quote.photoUrl && (
                      <img
                        src={quote.photoUrl}
                        alt={quote.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <cite className="not-italic text-xs font-bold text-[#311853] block">
                        {quote.name}
                      </cite>
                      <span className="text-[11px] text-slate-500 block">
                        {quote.role} · {quote.organization}
                      </span>
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        )}

        {/* Faixa de conversão pós-cases */}
        <div className="bg-[#311853] text-white rounded-3xl p-7 sm:p-9 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-white/10">
          <div className="max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-bold mb-2">
              Quer aplicar essa experiência na sua prefeitura, empresa ou organização de catadores?
            </h3>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Converse diretamente com Daniel Carvalho para avaliar o contexto da sua cidade ou programa de desenvolvimento de organizações de catadores.
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(contactData.defaultWhatsappMessage, 'secao-cases')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversion('whatsapp_click', {
                source: 'cases-banner',
                solution: 'conversa-inicial',
              })
            }
            className="shrink-0 inline-flex items-center gap-2 bg-[#9AC31C] hover:bg-[#86aa18] text-[#311853] font-extrabold text-sm px-6 py-3.5 rounded-xl shadow transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Falar com Daniel pelo WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
