export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}

const UTM_STORAGE_KEY = 'cicla_utm_params';
const UTM_KEYS: (keyof UtmParams)[] = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
];

export function captureUtmParams(): UtmParams {
  if (typeof window === 'undefined') return {};

  const searchParams = new URLSearchParams(window.location.search);
  const captured: UtmParams = {};

  UTM_KEYS.forEach((key) => {
    const val = searchParams.get(key);
    if (val) {
      captured[key] = val.trim();
    }
  });

  if (Object.keys(captured).length > 0) {
    try {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(captured));
    } catch {
      // Ignore storage restrictions
    }
    return captured;
  }

  return getStoredUtmParams();
}

export function getStoredUtmParams(): UtmParams {
  if (typeof window === 'undefined') return {};
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as UtmParams) : {};
  } catch {
    return {};
  }
}

export function formatUtmSummary(utms: UtmParams): string {
  const entries = Object.entries(utms).filter(([, value]) => Boolean(value));
  if (entries.length === 0) return 'Acesso direto';
  return entries.map(([key, value]) => `${key}=${value}`).join(' | ');
}

export function buildWhatsAppUrl(
  message: string,
  sourceLabel?: string
): string {
  const utms = getStoredUtmParams();
  const hasUtm = Object.keys(utms).length > 0;
  const fullMessage = hasUtm
    ? `${message}\n\n[Origem: ${sourceLabel || 'site'} · ${formatUtmSummary(utms)}]`
    : message;

  return `https://wa.me/5511970340808?text=${encodeURIComponent(fullMessage)}`;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export type ConversionEventName =
  | 'whatsapp_click'
  | 'evaluation_form_submit'
  | 'solution_cta_click';

export function trackConversion(
  eventName: ConversionEventName,
  params: Record<string, string | boolean | undefined> = {}
): void {
  if (typeof window === 'undefined') return;

  const utms = getStoredUtmParams();
  const payload = {
    event: eventName,
    ...params,
    ...utms,
    page_location: window.location.href,
    timestamp: new Date().toISOString(),
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, {
      ...params,
      ...utms,
    });
  }

  window.dispatchEvent(new CustomEvent('cicla:conversion', { detail: payload }));
}
