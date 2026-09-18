/**
 * Generates the static country and course pages from tools/content/*.
 *
 * Usage: node tools/build.mjs
 *
 * These pages carry the site's SEO weight, so their copy lives in the served HTML
 * rather than being fetched from Firestore at runtime. Editing the generated files
 * directly is fine for a one-off tweak, but the next build overwrites them — put
 * lasting changes in tools/content/.
 */
import { writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  renderPage, ctaStrip, faqSection, faqSchema, esc, SITE
} from './template.mjs';
import c1 from './content/countries-1.mjs';
import c2 from './content/countries-2.mjs';
import c3 from './content/countries-3.mjs';
import c4 from './content/countries-4.mjs';
import { CATEGORIES, COURSES } from './content/courses.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const LAST_REVIEWED = '18 September 2026';

// Nav order for the Study Destinations menu.
const COUNTRIES = [...c1, ...c2, ...c3, ...c4];

const paras = (arr) => arr.map(p => `            <p>${esc(p)}</p>`).join('\n');
const list = (arr) => `            <ul class="content-list">\n` +
  arr.map(i => `              <li>${esc(i)}</li>`).join('\n') + `\n            </ul>`;
const section = (heading, inner) => `            <h2>${esc(heading)}</h2>\n${inner}`;

function reviewNote() {
  return `            <p class="review-note">Last reviewed: ${LAST_REVIEWED}. Immigration rules, tuition fees and work rights change regularly. Everything on this page is general information, subject to current rules and individual eligibility — always confirm details with the official sources linked above before acting on them.</p>`;
}

function officialLinks(links) {
  if (!links?.length) return '';
  return section('Official Sources',
    `            <ul class="content-list">\n` +
    links.map(l => `              <li><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a></li>`).join('\n') +
    `\n            </ul>`);
}

function countryPage(country) {
  const hero = `      <section class="page-hero hero-gradient">
        <div class="container">
          <div class="country-hero-flag">${country.flag}</div>
          <span class="section-tag">Study in ${esc(country.name)}</span>
          <h1>Study in ${esc(country.name)}</h1>
          <p>${esc(country.tagline)}</p>
        </div>
      </section>`;

  const body = [
    paras(country.intro),
    section(`Why Consider Studying in ${country.name}?`, paras(country.why)),
    section('Popular Courses', list(country.popular_courses)),
    section('Study Levels', list(country.study_levels)),
    section('General Academic Requirements', list(country.academic_requirements)),
    section('English Language Requirements', list(country.english_requirements)),
    section('Approximate Tuition Costs', list(country.tuition)),
    section('Approximate Living Costs', list(country.living)),
    section('Main Intakes', list(country.intakes)),
    section('Scholarships', list(country.scholarships)),
    section('Application Process', list(country.application_process)),
    section('General Visa Information', list(country.visa)),
    faqSection(country.faqs),
    officialLinks(country.links),
    reviewNote(),
    ctaStrip(`studying in ${country.name}`),
    `            <h2>Explore Next</h2>\n            <div class="link-grid">
              <a href="/courses/">Browse courses by category</a>
              <a href="/check-my-profile/">Free profile assessment</a>
              <a href="/how-it-works.html">How our process works</a>
            </div>`
  ].join('\n\n');

  return renderPage({
    title: country.title,
    description: country.description,
    canonical: country.url,
    active: 'countries',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Study Destinations', url: '/#destinations' },
      { name: country.name, url: country.url }
    ],
    schema: faqSchema(country.faqs),
    hero,
    body
  }, COUNTRIES);
}

function coursePage(course) {
  const countryLinks = course.countries.map(name => {
    const c = COUNTRIES.find(x => x.name === name);
    return c ? `<a href="${c.url}">${esc(name)}</a>` : esc(name);
  }).join('\n              ');

  const hero = `      <section class="page-hero hero-gradient">
        <div class="container">
          <span class="section-tag">${esc(course.category)}</span>
          <h1>${esc(course.name)} Abroad</h1>
          <p>${esc(course.tagline)}</p>
        </div>
      </section>`;

  const body = [
    section('Course Overview', paras(course.overview)),
    section('Who This Course Suits', list(course.background)),
    section('Where You Can Study It', `            <div class="link-grid">\n              ${countryLinks}\n            </div>`),
    section('General Entry Requirements', list(course.requirements)),
    section('Indicative Costs', list(course.costs)),
    faqSection(course.faqs),
    reviewNote(),
    ctaStrip(`studying ${course.name} abroad`),
    `            <h2>Explore Next</h2>\n            <div class="link-grid">
              <a href="/courses/">All course categories</a>
              <a href="/check-my-profile/">Free profile assessment</a>
              <a href="/contact.html">Talk to a counsellor</a>
            </div>`
  ].join('\n\n');

  return renderPage({
    title: course.title,
    description: course.description,
    canonical: course.url,
    active: 'courses',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Courses', url: '/courses/' },
      { name: course.name, url: course.url }
    ],
    schema: faqSchema(course.faqs),
    hero,
    body
  }, COUNTRIES);
}

function coursesHub() {
  const hero = `      <section class="page-hero hero-gradient">
        <div class="container">
          <span class="section-tag">Courses</span>
          <h1>Find a Course That Fits Your Profile</h1>
          <p>Five subject areas that cover most of what Indian students study abroad — with honest notes on who each one suits.</p>
        </div>
      </section>`;

  const cards = CATEGORIES.map(cat => {
    const items = cat.courses.map(name => {
      const detailed = COURSES.find(c => c.name === name);
      return detailed
        ? `<a class="course-chip" href="${detailed.url}">${esc(name)}</a>`
        : `<span class="course-chip is-plain">${esc(name)}</span>`;
    }).join('\n                ');
    return `            <div class="course-category" id="${cat.slug}">
              <h2>${esc(cat.name)}</h2>
              <p>${esc(cat.blurb)}</p>
              <div class="course-chips">
                ${items}
              </div>
            </div>`;
  }).join('\n\n');

  const body = [
    `            <p>Choosing the subject before the country is usually the better order: entry requirements, costs and job prospects all follow from the course. Linked courses below have a detailed page; the rest are covered by our counsellors during your profile assessment.</p>`,
    cards,
    reviewNote(),
    ctaStrip('choosing the right course')
  ].join('\n\n');

  return renderPage({
    title: 'Courses to Study Abroad | Business, IT, Engineering, Healthcare | Fly Desire Overseas',
    description: 'Explore course categories for study abroad — business and management, IT and technology, engineering, healthcare and life sciences, hospitality and tourism — with entry requirements and indicative costs.',
    canonical: '/courses/',
    active: 'courses',
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Courses', url: '/courses/' }],
    hero,
    body
  }, COUNTRIES);
}

async function write(path, html) {
  const full = join(ROOT, path, 'index.html');
  await mkdir(join(ROOT, path), { recursive: true });
  await writeFile(full, html);
  console.log('wrote', join(path, 'index.html'));
}

const written = [];
for (const country of COUNTRIES) {
  await write(country.url, countryPage(country));
  written.push(country.url);
}
await write('/courses/', coursesHub());
written.push('/courses/');
for (const course of COURSES) {
  await write(course.url, coursePage(course));
  written.push(course.url);
}

// Sitemap covers the generated pages plus the hand-written ones.
const STATIC_PAGES = [
  '/', '/about.html', '/services.html', '/contact.html', '/check-my-profile/',
  '/how-it-works.html', '/success-stories.html', '/testimonials.html', '/updates.html',
  '/privacy-policy.html', '/terms.html', '/disclaimer.html'
];
const today = new Date().toISOString().slice(0, 10);
const urls = [...STATIC_PAGES, ...written]
  .map(u => `  <url>\n    <loc>${SITE.origin}${u}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
  .join('\n');
await writeFile(join(ROOT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
console.log('wrote sitemap.xml');
