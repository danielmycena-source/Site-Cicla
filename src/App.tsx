import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ImpactMetricsSection } from './components/ImpactMetricsSection';
import { SolutionsSection } from './components/SolutionsSection';
import { TargetAudiencesSection } from './components/TargetAudiencesSection';
import { ExperienciasSection } from './components/ExperienciasSection';
import { MetodologiaSection } from './components/MetodologiaSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { AudienceProfile } from './types/cicla';
import { captureUtmParams } from './utils/tracking';

export default function App() {
  const [selectedProfile, setSelectedProfile] =
    useState<AudienceProfile>('prefeitura');
  const [selectedChallengeHint, setSelectedChallengeHint] = useState<string>('');

  useEffect(() => {
    captureUtmParams();
  }, []);

  const handleSelectSolutionForForm = (
    profile: AudienceProfile,
    solutionTitle: string
  ) => {
    setSelectedProfile(profile);
    setSelectedChallengeHint(solutionTitle);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#575756] selection:bg-[#9AC31C] selection:text-[#311853]">
      <Navbar />

      <main className="flex-grow">
        {/* 1. Proposta de valor */}
        <Hero />

        {/* 2. Credenciais resumidas */}
        <ImpactMetricsSection />

        {/* 3. Soluções contratáveis */}
        <SolutionsSection
          onSelectSolutionForForm={handleSelectSolutionForForm}
        />

        {/* 4. Para quem trabalhamos */}
        <TargetAudiencesSection />

        {/* 5. Cases e resultados */}
        <ExperienciasSection />

        {/* 6. Metodologia da Cicla */}
        <MetodologiaSection />

        {/* 7. Sobre Daniel Carvalho e a trajetória da Cicla */}
        <AboutSection />

        {/* 8. Conversa inicial de avaliação & 9. Contatos */}
        <ContactSection
          selectedProfile={selectedProfile}
          selectedChallengeHint={selectedChallengeHint}
        />
      </main>

      {/* 9. Rodapé */}
      <Footer />

      <FloatingWhatsAppButton />
    </div>
  );
}
