import React from 'react';
import { valoresMarcaCicla } from '../data/ciclaReformedData';
import { Compass } from 'lucide-react';

export const MetodologiaSection: React.FC = () => {
  return (
    <section
      id="metodologia"
      className="py-16 md:py-20 bg-white text-[#575756] border-b border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#311853]/5 border border-[#311853]/10 text-[#311853] text-xs font-extrabold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5 text-[#9AC31C]" />
            <span>Metodologia da Cicla</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#311853] tracking-tight mb-2">
            Valores práticos alinhados aos Objetivos de Desenvolvimento Sustentável (ODS)
          </h2>

          <p className="text-sm text-slate-600 leading-relaxed">
            Catadores e suas organizações no centro do processo, unindo viabilidade operacional, governança e métricas conectadas diretamente às nossas quatro soluções.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {valoresMarcaCicla.map((valor) => {
            const titleColor =
              valor.accentColor === '#9AC31C' ? '#311853' : valor.accentColor;

            return (
              <div
                key={valor.id}
                className="rounded-2xl border border-slate-200/90 bg-[#FAFAFA] p-5 flex flex-col justify-between relative overflow-hidden"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-1.5"
                  style={{ backgroundColor: valor.accentColor }}
                />

                <div>
                  <span
                    className="text-xs font-extrabold uppercase tracking-wider block mb-1.5"
                    style={{ color: titleColor }}
                  >
                    {valor.number}. {valor.title}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
                    {valor.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/70">
                  <div
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-white text-[11px] font-bold"
                    style={{ backgroundColor: valor.ods.color }}
                  >
                    <span className="bg-black/20 px-1.5 py-0.5 rounded font-black">
                      {valor.ods.label}
                    </span>
                    <span className="leading-tight">{valor.ods.name}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
