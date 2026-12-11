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
  AlertTriangle,
  Mail,
} from 'lucide-react';

interface QuickDiagnosisFormProps {
  selectedSubject?: string;
  subjectSelectionKey?: number;
  className?: string;
  sourceContext?: string;
}

const PROFILE_OPTIONS: { value: AudienceProfile; label: string }[] = [
  { value: 'prefeitura', label: 'Prefeitura' },
  { value: 'empresa', label: 'Empresa' },
  { value: 'instituto', label: 'Instituto' },
  { value: 'fundacao', label: 'Fundação' },
  { value: 'cooperativa', label: 'Cooperativa de catadores' },
  { value: 'associacao', label: 'Associação de catadores' },
  { value: 'outro', label: 'Outro' },
];

const WEB3FORMS_ACCESS_KEY = (
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || ''
).trim();
const CUSTOM_FORM_ENDPOINT = (
  import.meta.env.VITE_CONTACT_FORM_ENDPOINT || ''
).trim();
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${contactData.email}`;

export const QuickDiagnosisForm: React.FC<QuickDiagnosisFormProps> = ({
  selectedSubject = '',
  subjectSelectionKey = 0,
  className = '',
  sourceContext = 'conversa-inicial',
}) => {
  const [formData, setFormData] = useState<EvaluationFormData>({
    nome: '',
    organizacao: '',
    perfil: '',
    email: '',
    whatsapp: '',
    assunto: selectedSubject,
    principalDesafio: '',
    consentimentoDados: false,
  });

  const [validationError, setValidationError] = useState<string>('');
  const [submitError, setSubmitError] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (subjectSelectionKey > 0 && selectedSubject) {
      setIsSubmitted(false);
      setSubmitError('');
      setValidationError('');
      setFormData((prev) => ({
        ...prev,
        assunto: selectedSubject,
      }));
    }
  }, [selectedSubject, subjectSelectionKey]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = e.target;
    setValidationError('');
    setSubmitError('');

    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildSummaryText = () => {
    const profileLabel =
      PROFILE_OPTIONS.find((p) => p.value === formData.perfil)?.label || '';

    const lines = [
      'Olá, Daniel. Solicitei uma conversa inicial pelo site da Cicla.',
      '',
      `Nome: ${formData.nome.trim()}`,
      `Organização: ${formData.organizacao.trim()}`,
    ];

    if (formData.assunto.trim()) {
      lines.push(`Assunto: ${formData.assunto.trim()}`);
    }
    if (profileLabel) {
      lines.push(`Perfil: ${profileLabel}`);
    }
    if (formData.email.trim()) {
      lines.push(`E-mail: ${formData.email.trim()}`);
    }
    if (formData.whatsapp.trim()) {
      lines.push(`WhatsApp: ${formData.whatsapp.trim()}`);
    }
    if (formData.principalDesafio.trim()) {
      lines.push(`Principal desafio: ${formData.principalDesafio.trim()}`);
    }

    return lines.join('\n');
  };

  const getWhatsAppSummaryHref = () => {
    return buildWhatsAppUrl(buildSummaryText(), sourceContext);
  };

  const getMailtoFallbackHref = () => {
    const subject = `Solicitação de conversa inicial${
      formData.assunto.trim() ? ` — ${formData.assunto.trim()}` : ''
    } (${formData.organizacao.trim() || 'Cicla'})`;
    return `mailto:${contactData.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(buildSummaryText())}`;
  };

  const validateForm = (): string | null => {
    if (formData.nome.trim().length < 2) {
      return 'Informe seu nome.';
    }
    if (formData.organizacao.trim().length < 2) {
      return 'Informe o nome da sua organização.';
    }

    const emailTrimmed = formData.email.trim();
    const whatsappTrimmed = formData.whatsapp.trim();

    if (!emailTrimmed && !whatsappTrimmed) {
      return 'Informe pelo menos um meio de contato: e-mail ou WhatsApp.';
    }

    if (emailTrimmed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      return 'Informe um endereço de e-mail válido.';
    }

    if (whatsappTrimmed && whatsappTrimmed.replace(/\D/g, '').length < 8) {
      return 'Informe um número de WhatsApp válido com DDD.';
    }

    if (!formData.consentimentoDados) {
      return 'Confirme o aviso de privacidade (LGPD) para enviar sua solicitação.';
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');
    setSubmitError('');

    const errorMessage = validateForm();
    if (errorMessage) {
      setValidationError(errorMessage);
      return;
    }

    setIsSubmitting(true);
    const utms = getStoredUtmParams();
    const profileLabel =
      PROFILE_OPTIONS.find((p) => p.value === formData.perfil)?.label || '';
    const emailTrimmed = formData.email.trim();
    const whatsappTrimmed = formData.whatsapp.trim();
    const assuntoTrimmed = formData.assunto.trim();
    const desafioTrimmed = formData.principalDesafio.trim();

    const subjectLine = `[Site Cicla] Solicitação de conversa inicial${
      assuntoTrimmed ? ` — ${assuntoTrimmed}` : ''
    } (${formData.organizacao.trim()})`;

    const formattedMessage = [
      `Organização: ${formData.organizacao.trim()}`,
      `Assunto: ${assuntoTrimmed || 'Conversa inicial'}`,
      `Perfil: ${profileLabel || 'Não informado'}`,
      `E-mail: ${emailTrimmed || 'Não informado'}`,
      `WhatsApp: ${whatsappTrimmed || 'Não informado'}`,
      `Principal desafio: ${desafioTrimmed || 'Não informado'}`,
      `Origem: ${sourceContext} (${formatUtmSummary(utms)})`,
    ].join('\n');

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 30000);

    try {
      let endpoint = FORMSUBMIT_ENDPOINT;
      let payload: Record<string, string | boolean>;

      if (WEB3FORMS_ACCESS_KEY) {
        endpoint = 'https://api.web3forms.com/submit';
        payload = {
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: subjectLine,
          from_name: `${formData.nome.trim()} (${formData.organizacao.trim()})`,
          name: formData.nome.trim(),
          organizacao: formData.organizacao.trim(),
          assunto: assuntoTrimmed || 'Conversa inicial',
          perfil: profileLabel || 'Não informado',
          whatsapp: whatsappTrimmed || 'Não informado',
          desafio: desafioTrimmed || 'Não informado',
          origem: `${sourceContext} (${formatUtmSummary(utms)})`,
          message: formattedMessage,
        };
        if (emailTrimmed) {
          payload.email = emailTrimmed;
          payload.replyto = emailTrimmed;
        }
      } else if (CUSTOM_FORM_ENDPOINT) {
        endpoint = CUSTOM_FORM_ENDPOINT;
        payload = {
          nome: formData.nome.trim(),
          organizacao: formData.organizacao.trim(),
          assunto: assuntoTrimmed || 'Conversa inicial',
          perfil: profileLabel || 'Não informado',
          whatsapp: whatsappTrimmed || 'Não informado',
          principalDesafio: desafioTrimmed || 'Não informado',
          origem: `${sourceContext} (${formatUtmSummary(utms)})`,
          _subject: subjectLine,
        };
        if (emailTrimmed) {
          payload.email = emailTrimmed;
          payload._replyto = emailTrimmed;
        }
      } else {
        // FormSubmit AJAX fallback: omitir campo email quando vazio evita erro de validação de e-mail
        payload = {
          name: formData.nome.trim(),
          organizacao: formData.organizacao.trim(),
          assunto: assuntoTrimmed || 'Conversa inicial',
          perfil: profileLabel || 'Não informado',
          whatsapp: whatsappTrimmed || 'Não informado',
          desafio: desafioTrimmed || 'Não informado',
          origem: `${sourceContext} (${formatUtmSummary(utms)})`,
          message: formattedMessage,
          _subject: subjectLine,
          _template: 'table',
          _captcha: 'false',
        };
        if (emailTrimmed) {
          payload.email = emailTrimmed;
          payload._replyto = emailTrimmed;
        }
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => null);
      const isRejected =
        !response.ok ||
        data?.success === false ||
        data?.success === 'false';

      if (isRejected) {
        const rawMsg =
          typeof data?.message === 'string' ? data.message : '';
        if (/activat/i.test(rawMsg)) {
          throw new Error('ACTIVATION_REQUIRED');
        }
        throw new Error(rawMsg || 'SUBMIT_FAILED');
      }

      trackConversion('evaluation_form_submit', {
        perfil: formData.perfil || 'nao-informado',
        subject: assuntoTrimmed || 'conversa-inicial',
        contact_channel:
          emailTrimmed && whatsappTrimmed
            ? 'email-e-whatsapp'
            : emailTrimmed
              ? 'email'
              : 'whatsapp',
        source: sourceContext,
        utm_summary: formatUtmSummary(utms),
        consent_given: formData.consentimentoDados,
      });

      setIsSubmitted(true);
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      if (code === 'ACTIVATION_REQUIRED') {
        setSubmitError(
          `Este domínio de prévia ainda aguarda confirmação do serviço de envio em ${contactData.email}. Enquanto isso, você pode concluir o contato imediatamente pelo WhatsApp ou por e-mail abaixo.`
        );
      } else {
        setSubmitError(
          `Não foi possível confirmar o envio automático agora. Tente novamente ou envie sua solicitação diretamente pelo WhatsApp ou pelo e-mail ${contactData.email}.`
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div
        id="form-confirmacao-sucesso"
        className={`bg-white rounded-3xl p-8 sm:p-10 border border-[#9AC31C]/50 shadow-xl text-center ${className}`}
        role="status"
        aria-live="polite"
      >
        <div className="w-16 h-16 rounded-full bg-[#9AC31C]/20 text-[#311853] flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-9 h-9 text-[#9AC31C]" />
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-[#311853] mb-3 leading-snug">
          Recebemos sua solicitação. Daniel vai entrar em contato para combinar um horário.
        </h3>
        <p className="text-slate-600 text-sm sm:text-base mb-6 max-w-md mx-auto leading-relaxed">
          Dados registrados para <strong className="text-[#311853]">{formData.nome}</strong> ({formData.organizacao})
          {formData.assunto.trim() ? (
            <>
              {' '}sobre <strong className="text-[#311853]">{formData.assunto.trim()}</strong>
            </>
          ) : null}
          .
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={getWhatsAppSummaryHref()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversion('whatsapp_click', {
                source: 'form-confirmation',
                perfil: formData.perfil || 'nao-informado',
              })
            }
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#9AC31C] hover:bg-[#86aa18] text-[#311853] font-extrabold text-sm px-6 py-3.5 rounded-xl shadow transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Falar no WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setIsSubmitted(false)}
            className="w-full sm:w-auto text-xs font-semibold text-slate-500 hover:text-[#311853] py-2 px-4 cursor-pointer"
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
          Solicite uma conversa inicial
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
          Em uma conversa de até 30 minutos, vamos conhecer o desafio da sua organização, identificar possíveis caminhos e avaliar como a Cicla poderá contribuir.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
              placeholder="Prefeitura, empresa, instituto ou organização de catadores"
              className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#9AC31C] text-slate-800"
            />
          </div>
        </div>

        {/* Meio de contato: e-mail ou WhatsApp */}
        <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <span className="text-xs font-bold text-[#311853]">
              Meio de contato *
            </span>
            <span className="text-[11px] font-medium text-slate-600">
              Informe e-mail, WhatsApp ou ambos
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="eval-email"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                E-mail
              </label>
              <input
                id="eval-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="nome@organizacao.com.br"
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#9AC31C] text-slate-800"
              />
            </div>

            <div>
              <label
                htmlFor="eval-whatsapp"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                WhatsApp
              </label>
              <input
                id="eval-whatsapp"
                type="tel"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleChange}
                placeholder="(11) 99999-9999"
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#9AC31C] text-slate-800"
              />
            </div>
          </div>
        </div>

        {/* Assunto (preenchido automaticamente pelas soluções, editável/opcional) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="eval-assunto"
              className="block text-xs font-bold text-[#311853] mb-1"
            >
              Assunto <span className="font-normal text-slate-500">(opcional)</span>
            </label>
            <input
              id="eval-assunto"
              type="text"
              name="assunto"
              value={formData.assunto}
              onChange={handleChange}
              placeholder="Ex.: Contratação municipal de cooperativas de catadores"
              className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#9AC31C] text-slate-800"
            />
          </div>

          <div>
            <label
              htmlFor="eval-perfil"
              className="block text-xs font-bold text-[#311853] mb-1"
            >
              Perfil <span className="font-normal text-slate-500">(opcional)</span>
            </label>
            <select
              id="eval-perfil"
              name="perfil"
              value={formData.perfil}
              onChange={handleChange}
              className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#9AC31C] text-slate-800"
            >
              <option value="">Selecione um perfil (opcional)</option>
              {PROFILE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="eval-desafio"
            className="block text-xs font-bold text-[#311853] mb-1"
          >
            Principal desafio <span className="font-normal text-slate-500">(opcional)</span>
          </label>
          <textarea
            id="eval-desafio"
            name="principalDesafio"
            rows={3}
            value={formData.principalDesafio}
            onChange={handleChange}
            placeholder="Descreva brevemente o contexto: contratação municipal de organizações de catadores, coleta seletiva, desenvolvimento ou monitoramento social."
            className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#9AC31C] text-slate-800 resize-none"
          />
        </div>

        {/* Consentimento e tratamento de dados (LGPD) */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5">
          <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-600 leading-relaxed">
            <input
              id="eval-consentimento"
              type="checkbox"
              name="consentimentoDados"
              required
              checked={formData.consentimentoDados}
              onChange={handleChange}
              className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#311853] focus:ring-[#9AC31C] shrink-0"
            />
            <span>
              Concordo com o uso dos dados informados exclusivamente para que a <strong>Cicla</strong> responda à solicitação e combine a conversa inicial, em conformidade com a LGPD (Lei nº 13.709/2018).
            </span>
          </label>
        </div>

        {validationError && (
          <div
            id="form-validation-error"
            role="alert"
            className="flex items-start gap-2.5 bg-amber-50 border border-amber-300 text-amber-950 rounded-xl p-3.5 text-xs sm:text-sm leading-relaxed"
          >
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>{validationError}</span>
          </div>
        )}

        {submitError && (
          <div
            id="form-submit-error"
            role="alert"
            className="bg-rose-50 border border-rose-300 text-rose-950 rounded-xl p-4 text-xs sm:text-sm leading-relaxed space-y-2.5"
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
              <p className="font-medium">{submitError}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pl-6">
              <a
                href={getWhatsAppSummaryHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-[#311853] bg-[#9AC31C]/30 hover:bg-[#9AC31C]/50 px-3 py-1.5 rounded-lg transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Enviar pelo WhatsApp</span>
              </a>
              <a
                href={getMailtoFallbackHref()}
                className="inline-flex items-center gap-1.5 font-bold text-[#311853] bg-white border border-rose-200 hover:bg-rose-100 px-3 py-1.5 rounded-lg transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Abrir no seu e-mail</span>
              </a>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            id="submit-conversa-avaliacao"
            type="submit"
            disabled={isSubmitting}
            className="flex-1 inline-flex items-center justify-center gap-2.5 bg-[#311853] hover:bg-[#23103c] text-white font-extrabold text-sm sm:text-base py-3.5 px-6 rounded-xl shadow-lg transition-all transform active:scale-[0.99] disabled:opacity-75 cursor-pointer"
          >
            {isSubmitting ? (
              <span>Enviando solicitação...</span>
            ) : (
              <>
                <Send className="w-4 h-4 text-[#9AC31C]" />
                <span>Solicite uma conversa inicial</span>
              </>
            )}
          </button>

          <a
            id="form-cta-whatsapp"
            href={buildWhatsAppUrl(
              contactData.defaultWhatsappMessage,
              'form-ao-lado'
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversion('whatsapp_click', {
                source: 'form-side-button',
                solution: formData.assunto.trim() || 'conversa-inicial',
              })
            }
            className="inline-flex items-center justify-center gap-2 bg-[#9AC31C] hover:bg-[#86aa18] text-[#311853] font-extrabold text-sm px-5 py-3.5 rounded-xl shadow transition-all whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-current shrink-0" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>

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
