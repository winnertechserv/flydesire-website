import { db, esc } from '/firebase-config.js';
import '/analytics.js';
import { collection, getDocs, doc, getDoc } from 'https://www.gstatic.com/firebasejs/11.7.1/firebase-firestore.js';

const today = new Date().toISOString().split('T')[0];

function isVisible(c) {
  if (!c.enabled) return false;
  if (c.start_date && today < c.start_date) return false;
  if (c.end_date && today > c.end_date) return false;
  return true;
}

/**
 * Fetch a collection and sort by `order` on the client. A Firestore `orderBy` query
 * silently drops documents that lack the ordered field; these collections are small,
 * so sorting here means a doc added without `order` still shows up.
 */
async function getOrdered(name) {
  const snap = await getDocs(collection(db, name));
  return snap.docs
    .map(d => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER));
}

async function loadCountries() {
  try {
    const countries = (await getOrdered('countries')).filter(isVisible);
    // The destination pages are static HTML, and the menu is rendered into the page
    // with them. Firestore only reorders or hides entries, so it may replace the menu
    // only once every visible country carries the `url` of its page — otherwise a
    // half-migrated collection would silently shrink the menu on every page.
    if (countries.length === 0 || !countries.every(c => c.url)) return;

    const dropdown = document.getElementById('countries-dropdown');
    if (dropdown) {
      dropdown.innerHTML = countries.map(c => {
        const flagHtml = c.flag_url
          ? `<img src="${esc(c.flag_url)}" alt="" style="width:22px;height:15px;object-fit:cover;border-radius:2px;margin-right:6px;vertical-align:middle;" />`
          : (c.flag ? `<span style="margin-right:6px;">${esc(c.flag)}</span>` : '');
        return `<a class="nav-dropdown-link" href="${esc(c.url)}">${flagHtml}${esc(c.name)}</a>`;
      }).join('');
    }

    const footerDest = document.getElementById('footer-destinations');
    if (footerDest) {
      footerDest.innerHTML = '<h4>Study Destinations</h4>' +
        countries.slice(0, 8).map(c =>
          `<a href="${esc(c.url)}">${esc(c.name)}</a>`
        ).join('');
    }
  } catch (_) {
    // Keep the static fallback markup on error.
  }
}

function initDropdown(btnId, navItemId) {
  const btn = document.getElementById(btnId);
  const navItem = document.getElementById(navItemId);
  if (!btn || !navItem) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navItem.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
    // close other dropdowns
    document.querySelectorAll('.nav-item.open').forEach(el => {
      if (el !== navItem) {
        el.classList.remove('open');
        const otherBtn = el.querySelector('.nav-dropdown-btn');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.addEventListener('click', () => {
    navItem.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  });
}

async function loadContactInfo() {
  try {
    const snap = await getDoc(doc(db, 'site_config', 'contact'));
    if (!snap.exists()) return;
    const d = snap.data();
    const phone = d.phone || '';
    const phoneDisplay = d.phone_display || phone;
    const email = d.email || '';
    const hours = d.office_hours || '';
    const waText = encodeURIComponent(d.whatsapp_text || '');
    const nl2br = s => esc(s).replace(/\n/g, '<br />');

    // Header phone
    document.querySelectorAll('.header-phone').forEach(el => {
      el.textContent = phoneDisplay;
      el.href = `tel:+${phone}`;
    });

    // WhatsApp FAB + any whatsapp buttons that do not carry their own pre-filled text
    document.querySelectorAll('.whatsapp-fab, .btn-whatsapp').forEach(el => {
      if (el.tagName === 'A' && !el.dataset.waText) el.href = `https://wa.me/${phone}?text=${waText}`;
    });

    // Footer contact info
    const footerContact = document.getElementById('footer-contact-info');
    if (footerContact) {
      const officesHtml = (d.offices || []).map(o =>
        `<p class="office"><strong>${esc(o.name)}</strong><br />${nl2br(o.address)}</p>`
      ).join('');
      footerContact.innerHTML = `<h4>Our Offices</h4>
        ${officesHtml}
        <a href="tel:+${esc(phone)}">${esc(phoneDisplay)}</a>
        <a href="mailto:${esc(email)}">${esc(email)}</a>`;
    }

    // Contact page cards (only present on /contact.html)
    const cardsEl = document.getElementById('contact-info-cards');
    if (cardsEl && (d.offices || []).length) {
      cardsEl.innerHTML = d.offices.map(o =>
        `<div class="contact-card"><h4>${esc(o.name)}</h4><p>${nl2br(o.address)}</p></div>`
      ).join('') + `
        <div class="contact-card"><h4>Phone / WhatsApp</h4><a href="tel:+${esc(phone)}">${esc(phoneDisplay)}</a></div>
        <div class="contact-card"><h4>Email</h4><a href="mailto:${esc(email)}">${esc(email)}</a></div>
        <div class="contact-card"><h4>Office Hours</h4><p>${nl2br(hours)}</p></div>`;
    } else if (cardsEl) {
      const pl = document.getElementById('contact-phone-link');
      if (pl && phone) { pl.href = `tel:+${phone}`; pl.textContent = phoneDisplay; }
      const el = document.getElementById('contact-email-link');
      if (el && email) { el.href = `mailto:${email}`; el.textContent = email; }
      const hc = document.getElementById('contact-hours-card');
      if (hc && hours) hc.querySelector('p').innerHTML = nl2br(hours);
    }
  } catch (_) {}
}

initDropdown('countries-btn', 'countries-nav-item');
initDropdown('tools-btn', 'tools-nav-item');
initDropdown('stories-btn', 'stories-nav-item');
loadCountries();
loadContactInfo();
