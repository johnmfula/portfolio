declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventName =
  | 'article_view'
  | 'service_page_view'
  | 'consultation_cta_click'
  | 'whatsapp_click'
  | 'email_click'
  | 'project_brief_submit'
  | 'complexity_estimate'
  | 'checklist_download'
  | 'newsletter_subscribe'
  | 'code_copy';

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  try {
    window.gtag('event', eventName, params ?? {});
  } catch {
    // Ignore analytics errors if blocked by ad blockers or offline
  }
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanDigits = phoneDigits.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}
