/**
 * Shared page shell for the generated country and course pages.
 *
 * These pages are static HTML on purpose: they carry the site's SEO weight, so the
 * copy has to be in the served markup rather than fetched from Firestore at runtime.
 * Run `node tools/build.mjs` after editing content or this template.
 */

export const SITE = {
  origin: 'https://flydesire.com',
  phone: '918826947257',
  phoneDisplay: '+91 88269 47257',
  email: 'admissions@flydesire.com',
  logo: '/assets/fly-desire-logo-v3.svg'
};

export const esc = (s) => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const wa = (text) => `https://wa.me/${SITE.phone}?text=${encodeURIComponent(text)}`;

export function nav(active, countries) {
  const link = (href, label, key) =>
    `<a class="nav-link${active === key ? ' active' : ''}" href="${href}">${label}</a>`;
  const destinations = countries
    .map(c => `<a class="nav-dropdown-link" href="${c.url}">${esc(c.name)}</a>`)
    .join('\n              ');
  return `        <nav class="nav" id="main-nav">
          ${link('/index.html', 'Home', 'home')}
          <div class="nav-item" id="countries-nav-item">
            <button class="nav-link nav-dropdown-btn${active === 'countries' ? ' active' : ''}" id="countries-btn" aria-haspopup="true" aria-expanded="false">Study Destinations ▾</button>
            <div class="nav-dropdown" id="countries-dropdown" role="menu">
              ${destinations}
            </div>
          </div>
          ${link('/courses/', 'Courses', 'courses')}
          <div class="nav-item" id="tools-nav-item">
            <button class="nav-link nav-dropdown-btn${active === 'tools' ? ' active' : ''}" id="tools-btn" aria-haspopup="true" aria-expanded="false">Find Your Option ▾</button>
            <div class="nav-dropdown" id="tools-dropdown" role="menu">
              <a class="nav-dropdown-link" href="/check-my-profile/">Check My Profile</a>
              <a class="nav-dropdown-link" href="/compare-countries/">Compare Countries</a>
              <a class="nav-dropdown-link" href="/budget-calculator/">Budget Calculator</a>
              <a class="nav-dropdown-link" href="/study-abroad-guides/">Study Abroad Guides</a>
            </div>
          </div>
          ${link('/how-it-works.html', 'How It Works', 'how')}
          <div class="nav-item" id="stories-nav-item">
            <button class="nav-link nav-dropdown-btn${active === 'stories' ? ' active' : ''}" id="stories-btn" aria-haspopup="true" aria-expanded="false">Stories ▾</button>
            <div class="nav-dropdown" id="stories-dropdown" role="menu">
              <a class="nav-dropdown-link" href="/success-stories.html">Success Stories</a>
              <a class="nav-dropdown-link" href="/testimonials.html">Testimonials</a>
              <a class="nav-dropdown-link" href="/updates.html">Study Abroad Updates</a>
            </div>
          </div>
          ${link('/about.html', 'About Us', 'about')}
          ${link('/contact.html', 'Contact', 'contact')}
          <a class="btn btn-secondary nav-cta" href="/check-my-profile/">Check My Profile</a>
        </nav>`;
}

export function footer() {
  return `    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <div class="footer-brand">
            <img class="footer-logo" src="${SITE.logo}" alt="Fly Desire logo" />
          </div>
          <p>Fly Desire Overseas is an India-based overseas education consultancy specializing in student visa services and international admissions since 2018.</p>
          <div class="social-row">
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">Twitter</a>
          </div>
        </div>
        <div>
          <h4>Quick Links</h4>
          <a href="/check-my-profile/">Check My Profile</a>
          <a href="/compare-countries/">Compare Countries</a>
          <a href="/budget-calculator/">Budget Calculator</a>
          <a href="/courses/">Courses</a>
          <a href="/how-it-works.html">How It Works</a>
          <a href="/about.html">About Us</a>
          <a href="/contact.html">Contact Us</a>
          <a href="/success-stories.html">Success Stories</a>
        </div>
        <div id="footer-destinations">
          <h4>Study Destinations</h4>
          <p>Australia</p>
          <p>United Kingdom</p>
          <p>Canada</p>
          <p>United States</p>
          <p>Germany</p>
          <p>Ireland</p>
        </div>
        <div id="footer-contact-info">
          <h4>Our Offices</h4>
          <p class="office"><strong>Delhi Office</strong><br />G-122, Adhyapak Nagar, Nangloi, West Delhi, Delhi – 110041</p>
          <p class="office"><strong>Lucknow Office</strong><br />C 4/50, Viraj Khand-4, Gomti Nagar, Lucknow, UP – 226010</p>
          <a href="tel:+${SITE.phone}">${SITE.phoneDisplay}</a>
          <a href="mailto:${SITE.email}">${SITE.email}</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 Fly Desire Overseas. All rights reserved.</p>
        <div class="footer-legal">
          <a href="/privacy-policy.html">Privacy Policy</a>
          <a href="/terms.html">Terms &amp; Conditions</a>
          <a href="/disclaimer.html">Disclaimer</a>
        </div>
        <p>GST: 07DVFPK0867L1Z6</p>
      </div>
    </footer>`;
}

/** The CTA pair that closes every country and course page (§7, §10). */
export function headerActions() {
  return `        <div class="header-actions">
          <a class="header-phone" href="tel:+${SITE.phone}">${SITE.phoneDisplay}</a>
          <a class="btn btn-secondary" href="/check-my-profile/">Check My Profile</a>
        </div>`;
}

/** @param {string} subject  used in the WhatsApp message; `heading` overrides the default title. */
export function ctaStrip(subject, heading) {
  return `        <div class="country-cta-strip">
          <h3>${esc(heading || `Not sure if your profile fits ${subject}?`)}</h3>
          <p>Share your marks, English score and budget. A Fly Desire counsellor will review your profile and come back with realistic options — no guarantees, just honest guidance.</p>
          <div class="cta-row">
            <a class="btn btn-secondary btn-lg" href="/check-my-profile/">Check My Profile – Free</a>
            <a class="btn btn-whatsapp btn-lg" href="${wa(`Hello! I would like guidance about ${subject}.`)}" target="_blank" rel="noopener noreferrer" data-wa-text="1">Ask on WhatsApp</a>
          </div>
        </div>`;
}

export function faqSection(faqs) {
  if (!faqs?.length) return '';
  const items = faqs.map(f => `          <details class="faq-item">
            <summary>${esc(f.q)}</summary>
            <p>${esc(f.a)}</p>
          </details>`).join('\n');
  return `        <h2>Frequently Asked Questions</h2>
        <div class="faq-list">
${items}
        </div>`;
}

export function faqSchema(faqs) {
  if (!faqs?.length) return '';
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  };
  return `  <script type="application/ld+json">${JSON.stringify(data)}</script>\n`;
}

export function breadcrumbSchema(trail) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem', position: i + 1, name: t.name, item: SITE.origin + t.url
    }))
  };
  return `  <script type="application/ld+json">${JSON.stringify(data)}</script>\n`;
}

export function organizationSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Fly Desire Overseas',
    url: SITE.origin,
    logo: SITE.origin + SITE.logo,
    email: SITE.email,
    telephone: '+' + SITE.phone,
    address: [
      { '@type': 'PostalAddress', streetAddress: 'G-122, Adhyapak Nagar, Nangloi', addressLocality: 'West Delhi', addressRegion: 'Delhi', postalCode: '110041', addressCountry: 'IN' },
      { '@type': 'PostalAddress', streetAddress: 'C 4/50, Viraj Khand-4, Gomti Nagar', addressLocality: 'Lucknow', addressRegion: 'Uttar Pradesh', postalCode: '226010', addressCountry: 'IN' }
    ]
  };
  return `  <script type="application/ld+json">${JSON.stringify(data)}</script>\n`;
}

/**
 * @param {object} page  title, description, canonical, active, breadcrumbs, hero, body, schema
 */
export function renderPage(page, countries) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}" />
  <link rel="canonical" href="${SITE.origin}${page.canonical}" />
  <meta property="og:title" content="${esc(page.title)}" />
  <meta property="og:description" content="${esc(page.description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${SITE.origin}${page.canonical}" />
  <link rel="icon" type="image/svg+xml" href="${SITE.logo}" />
  <link rel="shortcut icon" href="${SITE.logo}" />
  <link rel="apple-touch-icon" href="${SITE.logo}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="preconnect" href="https://images.unsplash.com" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Sora:wght@300;400;500;600;700&display=swap" />
  <link rel="stylesheet" href="/styles.css" />
${organizationSchema()}${breadcrumbSchema(page.breadcrumbs)}${page.schema || ''}</head>
<body>
  <div class="page">
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="/index.html" aria-label="Fly Desire Home">
          <img class="brand-logo" src="${SITE.logo}" alt="Fly Desire logo" />
        </a>
${nav(page.active, countries)}
${headerActions()}
        <button class="menu-toggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="main-nav">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>

    <main>
${page.hero}

      <section class="section">
        <div class="container" style="max-width:${page.maxWidth || '880px'};">
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            ${page.breadcrumbs.map((b, i) => i === page.breadcrumbs.length - 1
              ? `<span aria-current="page">${esc(b.name)}</span>`
              : `<a href="${b.url}">${esc(b.name)}</a>`).join(' <span class="crumb-sep">/</span> ')}
          </nav>
          <div class="${page.bare ? 'tool-content' : 'country-content'}">
${page.body}
          </div>
        </div>
      </section>
    </main>

${footer()}

    <a class="whatsapp-fab" href="${wa("Hello! I'm interested in overseas education consultation.")}" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <span>💬</span>
      <span class="fab-badge">1</span>
    </a>
  </div>

  <script>
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.getElementById('main-nav');
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('nav-open');
    });
  </script>
${page.extraScripts || ''}  <script type="module" src="/shared.js"></script>
</body>
</html>
`;
}
