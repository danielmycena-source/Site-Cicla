import React, { useState, useEffect } from 'react';
import { brandPalette, contactData } from '../data/ciclaReformedData';
import { AudienceProfile, EvaluationFormData } from '../types/cicla';
import {
  buildWhatsAppUrl,
  formatUtmSummary,
  getStoredUtmParams,
  trackConversion,
} from '../utils/tracking';
import {
  Send,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Clock,
  Calendar,
} from 'lucide-react';

interface QuickDiagnosisFormProps {
  initialPerfil?: AudienceProfile;
  initialDesafioHint?: string;
  className?: string;
  sourceContext?: string;
}

const PROFILE_OPTIONS: { value: AudienceProfile; label: string }[] = [
  { value: 'prefeitura', label: 'Prefeitura' },
  { value: 'empresa', label: 'Empresa' },
  { value: 'instituto', label: 'Instituto' },
  { value: 'fundacao', label: 'Fundação' },
  { value: 'cooperativa', label: 'Cooperativa' },
  { value: 'associacao', label: 'Associação' },
  { value: 'outro', label: 'Outro' },
];

export const QuickDiagnosisForm: React.FC<QuickDiagnosisFormProps> = ({
  initialPerfil = 'prefeitura',
  initialDesafioHint = '',
  className = '',
  sourceContext = 'conversa-inicial',
}) => {
  const [formData, setFormData] = useState<EvaluationFormData>({
    nome: '',
    organizacao: '',
    perfil: initialPerfil,
    email: '',
    whatsapp: '',
    principalDesafio: initialDesafioHint,
    consentimentoDados: false,
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      perfil: initialPerfil,
      principalDesafio:
        initialDesafioHint && !prev.principalDesafio
          ? `Tenho interesse em: ${initialDesafioHint}`
          : prev.principalDesafio,
    }));
  }, [initialPerfil, initialDesafioHint]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const getWhatsAppSummaryHref = () => {
    const profileLabel =
      PROFILE_OPTIONS.find((p) => p.value === formData.perfil)?.label ||
      formData.perfil;

    const mensagem =
      `Olá, Daniel. Solicitei uma conversa inicial de avaliação pelo site da Cicla.\n\n` +
      `Nome: ${formData.nome}\n` +
      `Organização: ${formData.organizacao}\n` +
      `Perfil: ${profileLabel}\n` +
      `E-mail: ${formData.email}\n` +
      `WhatsApp: ${formData.whatsapp}\n` +
      `Principal desafio: ${formData.principalDesafio || 'A detalhar na reunião'}`;

    return buildWhatsAppUrl(mensagem, sourceContext);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consentimentoDados) return;

    setIsSubmitting(true);
    const utms = getStoredUtmParams();

    trackConversion('evaluation_form_submit', {
      perfil: formData.perfil,
      source: sourceContext,
      utm_summary: formatUtmSummary(utms),
      consent_given: formData.consentimentoDados,
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 350);
  };

  if (isSubmitted) {
    return (
      <div
        className={`bg-white rounded-3xl p-8 sm:p-10 border border-[#9AC31C]/50 shadow-xl text-center ${className}`}
        role="status"
        aria-live="polite"
      >
        <div className="w-16 h-16 rounded-full bg-[#9AC31C]/20 text-[#311853] flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-9 h-9 text-[#9AC31C]" />
        </div>
        <h3 className="text-2xl font-extrabold text-[#311853] mb-3">
          Solicitação enviada com sucesso!
        </h3>
        <p className="text-slate-600 text-sm sm:text-base mb-6 max-w-md mx-auto leading-relaxed">
          Obrigado, <strong className="text-[#311853]">{formData.nome}</strong>. Recebemos os dados de{' '}
          <strong className="text-[#311853]">{formData.organizacao}</strong> para a{' '}
          <strong>conversa inicial de avaliação (até 30 minutos)</strong>. Retornaremos em até 1 dia útil pelo WhatsApp ou e-mail informado.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={getWhatsAppSummaryHref()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversion('whatsapp_click', {
                source: 'form-confirmation',
                perfil: formData.perfil,
              })
            }
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#9AC31C] hover:bg-[#86aa18] text-[#311853] font-extrabold text-sm px-6 py-3.5 rounded-xl shadow transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Enviar resumo agora no WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setIsSubmitted(false)}
            className="w-full sm:w-auto text-xs font-semibold text-slate-500 hover:text-[#311853] py-2 px-4"
          >
            Enviar outra solicitação
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-white rounded-3xl p-6 sm:p-9 border border-slate-200/90 shadow-2xl relative overflow-hidden ${className}`}
    >
      <div
        className="absolute top-0 left-0 right-0 h-2"
        style={{ backgroundColor: brandPalette.green }}
      />

      <div className="mb-6">
        <div className="inline-flex items-center gap-2 bg-[#9AC31C]/15 text-[#311853] px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-2">
          <Calendar className="w-3.5 h-3.5 text-[#311853]" />
          <span>Reunião de até 30 minutos</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-[#311853] tracking-tight">
          Conversa inicial de avaliação
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
          Em uma conversa de até 30 minutos, vamos conhecer o desafio da sua organização, identificar possíveis caminhos e avaliar como a Cicla poderá contribuir.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="eval-nome"
              className="block text-xs font-bold text-[#311853] mb-1"
            >
              Nome *
            </label>
            <input
              id="eval-nome"
              type="text"
              name="nome"
              required
              value={formData.nome}
              onChange={handleChange}
              placeholder="Seu nome completo"
              className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#9AC31C] text-slate-800"
            />
          </div>

          <div>
            <label
              htmlFor="eval-organizacao"
              className="block text-xs font-bold text-[#311853] mb-1"
            >
              Organização *
            </label>
            <input
              id="eval-organizacao"
              type="text"
              name="organizacao"
              required
              value={formData.organizacao}
              onChange={handleChange}
              placeholder="Prefeitura, empresa, instituto ou cooperativa"
              className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#9AC31C] text-slate-800"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="eval-perfil"
            className="block text-xs font-bold text-[#311853] mb-1"
          >
            Perfil *
          </label>
          <select
            id="eval-perfil"
            name="perfil"
            required
            value={formData.perfil}
            onChange={handleChange}
            className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#9AC31C] text-slate-800"
          >
            {PROFILE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="eval-email"
              className="block text-xs font-bold text-[#311853] mb-1"
            >
              E-mail *
            </label>
            <input
              id="eval-email"
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="nome@organizacao.com.br"
              className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#9AC31C] text-slate-800"
            />
          </div>

          <div>
            <label
              htmlFor="eval-whatsapp"
              className="block text-xs font-bold text-[#311853] mb-1"
            >
              WhatsApp *
            </label>
            <input
              id="eval-whatsapp"
              type="tel"
              name="whatsapp"
              required
              value={formData.whatsapp}
              onChange={handleChange}
              placeholder="(11) 99999-9999"
              className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#9AC31C] text-slate-800"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="eval-desafio"
            className="block text-xs font-bold text-[#311853] mb-1"
          >
            Principal desafio *
          </label>
          <textarea
            id="eval-desafio"
            name="principalDesafio"
            required
            rows={3}
            value={formData.principalDesafio}
            onChange={handleChange}
            placeholder="Descreva brevemente o contexto: coleta seletiva municipal, contratação de cooperativas, programa de desenvolvimento ou monitoramento de investimento social."
            className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#9AC31C] text-slate-800 resize-none"
          />
        </div>

        {/* Consentimento e tratamento de dados (LGPD) */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5">
          <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-600 leading-relaxed">
            <input
              type="checkbox"
              name="consentimentoDados"
              required
              checked={formData.consentimentoDados}
              onChange={handleChange}
              className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#311853] focus:ring-[#9AC31C] shrink-0"
            />
            <span>
              Concordo com o uso dos dados informados exclusivamente para que a <strong>Cicla</strong> responda à solicitação e agende a conversa inicial de avaliação, em conformidade com a LGPD (Lei nº 13.709/2018).
            </span>
          </label>
        </div>

        <button
          id="submit-conversa-avaliacao"
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2.5 bg-[#311853] hover:bg-[#23103c] text-white font-extrabold text-sm sm:text-base py-3.5 px-6 rounded-xl shadow-lg transition-all transform active:scale-[0.99] disabled:opacity-75"
        >
          {isSubmitting ? (
            <span>Enviando solicitação...</span>
          ) : (
            <>
              <Send className="w-4 h-4 text-[#9AC31C]" />
              <span>Solicitar conversa de avaliação</span>
            </>
          )}
        </button>

        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-500 pt-1 border-t border-slate-100">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#9AC31C]" />
            Retorno em até 1 dia útil
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#41B6C0]" />
            Atendimento direto com Daniel Carvalho
          </span>
        </div>
      </form>
    </div>
  );
};
