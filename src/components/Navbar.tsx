import React, { useState, useEffect } from 'react';
import { CiclaLogo } from './CiclaLogo';
import { contactData } from '../data/ciclaReformedData';
import { buildWhatsAppUrl, trackConversion } from '../utils/tracking';
import { MessageCircle, Menu, X, Calendar, Linkedin } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Soluções', href: '#solucoes' },
    { label: 'Para quem trabalhamos', href: '#para-quem-trabalhamos' },
    { label: 'Cases', href: '#experiencias' },
    { label: 'Metodologia', href: '#metodologia' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Contato', href: '#contato' },
  ];

  const handleWhatsAppClick = (source: string) => {
    trackConversion('whatsapp_click', {
      source,
      solution: 'conversa-inicial',
    });
  };

  return (
    <header
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#311853]/95 backdrop-blur-md shadow-lg shadow-[#311853]/25 py-3'
          : 'bg-[#311853] py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        <a
          href="#inicio"
          id="nav-logo-link"
          className="flex items-center gap-2 group transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AC31C] rounded-lg p-1 shrink-0"
          aria-label="Cicla - Página inicial"
        >
          <CiclaLogo variant="on-dark" height={34} />
          <span className="sr-only">Cicla</span>
        </a>

        <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              id={`nav-link-${link.href.replace('#', '')}`}
              href={link.href}
              className="text-white/85 hover:text-white font-semibold text-xs xl:text-sm transition-colors py-1 relative group whitespace-nowrap"
            >
              <span>{link.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#9AC31C] transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <a
            id="nav-linkedin-link"
            href={contactData.linkedinCompanyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:inline-flex p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            title="Página da Cicla no LinkedIn"
            aria-label="Página da Cicla no LinkedIn"
          >
            <Linkedin className="w-4 h-4 fill-current" />
          </a>

          <a
            id="nav-cta-conversa"
            href="#conversa-inicial"
            className="inline-flex items-center gap-1.5 bg-[#9AC31C] hover:bg-[#86aa18] text-[#311853] font-extrabold text-xs xl:text-sm px-3.5 xl:px-4 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all active:scale-95 whitespace-nowrap"
          >
            <Calendar className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-[#311853] shrink-0" />
            <span>Solicite uma conversa inicial</span>
          </a>

          <a
            id="nav-cta-whatsapp"
            href={buildWhatsAppUrl(contactData.defaultWhatsappMessage, 'navbar')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleWhatsAppClick('navbar')}
            className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs xl:text-sm px-3.5 py-2.5 rounded-full border border-white/20 transition-all whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-[#9AC31C] shrink-0" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>

        <button
          id="mobile-menu-toggle-btn"
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-white hover:text-[#9AC31C] rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AC31C]"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#24113E] border-t border-white/10 px-4 pt-4 pb-6 shadow-2xl"
        >
          <nav className="flex flex-col gap-1.5" aria-label="Navegação móvel">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/90 hover:text-[#9AC31C] text-sm font-semibold py-2.5 px-3 rounded-xl hover:bg-white/5 transition-colors"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-3 mt-2 border-t border-white/10 flex flex-col gap-2">
              <a
                id="mobile-cta-conversa"
                href="#conversa-inicial"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-[#9AC31C] text-[#311853] font-bold text-sm py-3 rounded-xl shadow text-center"
              >
                <Calendar className="w-4 h-4" />
                <span>Solicite uma conversa inicial</span>
              </a>

              <a
                id="mobile-cta-whatsapp"
                href={buildWhatsAppUrl(contactData.defaultWhatsappMessage, 'navbar-mobile')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  handleWhatsAppClick('navbar-mobile');
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 bg-white/10 text-white font-semibold text-sm py-3 rounded-xl border border-white/15"
              >
                <MessageCircle className="w-4 h-4 text-[#9AC31C]" />
                <span>Falar no WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
