import React from 'react';
import { targetAudiences } from '../data/ciclaReformedData';
import { Building2, Factory, Users, HeartHandshake } from 'lucide-react';

export const TargetAudiencesSection: React.FC = () => {
  return (
    <section
      id="para-quem-trabalhamos"
      className="py-16 md:py-20 bg-white text-[#575756] border-b border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#311853] bg-[#9AC31C]/20 px-3 py-1 rounded-full">
              Para quem trabalhamos
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#311853] mt-3 mb-2 tracking-tight">
              Contratantes, financiadores e organizações atendidas
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Os catadores e suas organizações são protagonistas da metodologia da Cicla, conectados às políticas públicas municipais e ao investimento social privado.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {targetAudiences.map((audience) => {
            const Icon =
              audience.iconName === 'Building2'
                ? Building2
                : audience.iconName === 'Factory'
                ? Factory
                : audience.iconName === 'Users'
                ? Users
                : HeartHandshake;

            const badgeColor =
              audience.accentColor === '#9AC31C' ? '#311853' : audience.accentColor;

            return (
              <div
                key={audience.id}
                className="rounded-2xl border border-slate-200/90 bg-[#FAFAFA] p-6 flex flex-col justify-between hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: `${audience.accentColor}18`,
                        color: badgeColor,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className="text-[11px] font-bold px-2.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor: `${audience.accentColor}15`,
                        color: badgeColor,
                      }}
                    >
                      {audience.relatedSolutions}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#311853] mb-1 leading-snug">
                    {audience.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 mb-3">
                    {audience.subtitle}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {audience.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
