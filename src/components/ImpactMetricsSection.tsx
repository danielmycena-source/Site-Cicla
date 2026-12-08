import React from 'react';
import { credentialMetrics, brandPalette } from '../data/ciclaReformedData';
import { Calendar, Award, Users, MapPin } from 'lucide-react';

export const ImpactMetricsSection: React.FC = () => {
  return (
    <section
      id="credenciais"
      aria-label="Credenciais resumidas da Cicla"
      className="relative -mt-8 z-20 max-w-7xl mx-auto px-4 sm:px-6"
    >
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-10">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-[11px] uppercase tracking-widest font-extrabold text-[#311853] bg-[#9AC31C]/20 px-3 py-1 rounded-full">
            Trajetória & Alcance
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#311853] mt-2">
            Experiência consolidada em campo desde 2003 e atuação institucional desde 2011
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-slate-100">
          {credentialMetrics.map((item, index) => {
            const Icon =
              item.iconName === 'Award'
                ? Award
                : item.iconName === 'Calendar'
                ? Calendar
                : item.iconName === 'Users'
                ? Users
                : MapPin;

            const iconColors = [
              brandPalette.purple,
              brandPalette.cyan,
              brandPalette.pink,
              brandPalette.green,
            ];

            return (
              <div
                key={item.id}
                className={`flex flex-col items-center text-center px-3 ${
                  index > 0 ? 'pt-6 sm:pt-0' : ''
                }`}
              >
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center mb-3 shadow-xs"
                  style={{
                    backgroundColor: `${iconColors[index % iconColors.length]}15`,
                    color: iconColors[index % iconColors.length] === brandPalette.green ? brandPalette.purple : iconColors[index % iconColors.length],
                  }}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <span className="text-2xl sm:text-3xl font-extrabold text-[#311853] tracking-tight">
                  {item.value}
                </span>

                <span className="text-sm font-bold text-slate-900 mt-1">
                  {item.label}
                </span>

                <p className="text-xs text-slate-600 mt-1 leading-relaxed max-w-[230px]">
                  {item.sublabel}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
