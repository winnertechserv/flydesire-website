/**
 * GA4 loading and conversion tracking (§15 of the Phase 1 brief).
 *
 * Imported by shared.js, so every page that loads the shared shell is measured.
 * Click tracking is delegated from the document, which means it also covers the
 * WhatsApp, phone and email links that shared.js rewrites from Firestore.
 */
const MEASUREMENT_ID = 'G-SX5NLJSN8V';

// Analytics on a developer's machine only pollutes the real numbers.
const isLocal = ['localhost', '127.0.0.1', '::1'].includes(location.hostname);

window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }

if (!isLocal) {
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', MEASUREMENT_ID);
}

/** Record a conversion event. Safe to call before (or without) GA loading. */
export function track(name, params = {}) {
  const payload = { page_path: location.pathname, ...params };
  if (isLocal) { console.debug('[analytics]', name, payload); return; }
  gtag('event', name, payload);
}

function initClickTracking() {
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href') || '';

    if (href.includes('wa.me') || link.classList.contains('whatsapp-fab')) {
      track('whatsapp_click', { link_text: link.textContent.trim().slice(0, 60) });
    } else if (href.startsWith('tel:')) {
      track('phone_click');
    } else if (href.startsWith('mailto:')) {
      track('email_click');
    } else if (href.startsWith('/check-my-profile')) {
      track('profile_cta_click', { link_text: link.textContent.trim().slice(0, 60) });
    }
  });

  // Pages fire these on their own forms; the listener keeps the GA wiring in one file.
  window.addEventListener('fd:profile_submit', (e) => {
    track('profile_submit', { preferred_country: e.detail?.country || '' });
  });
  window.addEventListener('fd:contact_submit', (e) => {
    track('contact_submit', { destination: e.detail?.destination || '' });
  });
}

/** Country and course pages report their enquiries against the page they came from. */
function initPageContext() {
  const path = location.pathname;
  if (path.startsWith('/study-in-')) {
    document.addEventListener('submit', () => track('country_page_enquiry', { page: path }));
  } else if (path.startsWith('/courses/')) {
    document.addEventListener('submit', () => track('course_page_enquiry', { page: path }));
  }
}

initClickTracking();
initPageContext();
