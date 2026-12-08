/**
 * First-touch attribution for every form on the site (§11, §15 of the Phase 1 brief).
 *
 * The first page of a visit decides the source; later navigation must not overwrite it,
 * otherwise every lead looks like it came from our own site. Stored in sessionStorage so
 * it survives internal navigation without following the visitor between sessions.
 */
const KEY = 'fd_attribution';

const NETWORKS = [
  [/(^|\.)google\./, 'Google'],
  [/(^|\.)bing\./, 'Bing'],
  [/(^|\.)instagram\./, 'Instagram'],
  [/(^|\.)facebook\.|(^|\.)fb\./, 'Facebook'],
  [/(^|\.)youtube\.|(^|\.)youtu\.be/, 'YouTube'],
  [/(^|\.)linkedin\./, 'LinkedIn'],
  [/(^|\.)t\.co$|(^|\.)twitter\.|(^|\.)x\.com$/, 'Twitter'],
  [/(^|\.)whatsapp\./, 'WhatsApp']
];

function classify(referrer, utmSource) {
  if (utmSource) return utmSource;
  if (!referrer) return 'Direct';
  let host;
  try { host = new URL(referrer).hostname.toLowerCase(); } catch (_) { return 'Referral'; }
  if (host === self.location.hostname) return 'Direct';
  for (const [re, name] of NETWORKS) if (re.test(host)) return name;
  return 'Referral';
}

function read() {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return null;
}

/** First-touch attribution for this visit; safe to call on every page. */
export function captureSource() {
  const existing = read();
  if (existing) return existing;

  const params = new URLSearchParams(self.location.search);
  const data = {
    lead_source: classify(document.referrer, params.get('utm_source') || ''),
    landing_page: self.location.pathname + self.location.search,
    referrer: document.referrer || '',
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || ''
  };
  try { sessionStorage.setItem(KEY, JSON.stringify(data)); } catch (_) {}
  return data;
}
