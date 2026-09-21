/**
 * The two interactive Phase 2 tools: country comparison (§7) and budget
 * calculator (§8). Both read /data/compare.json, which the build writes from
 * tools/content/compare.mjs, so the numbers live in one reviewed place.
 *
 * The calculator also looks for a `cost_bands/current` document in Firestore and
 * prefers it when present, which is how an administrator overrides the figures
 * without a developer (§8).
 */
import { esc } from './template.mjs';

export function comparePage(countries) {
  const options = countries.map(c =>
    `<option value="${esc(c.slug)}">${esc(c.name)}</option>`).join('\n                ');

  const body = `            <p>Pick two or three destinations to see the same facts side by side — costs, entry requirements, intakes, scholarships and the application process.</p>
            <p class="tool-note">This is a factual comparison, not a ranking. There is no "best" country: the right one depends on your marks, your budget and what you want to do afterwards. Nothing here predicts a visa or admission outcome.</p>

            <div class="tool-panel">
              <div class="tool-row" id="compare-pickers">
                <label class="field">
                  <span>Destination 1</span>
                  <select class="compare-pick" data-slot="0">${'\n                '}${options}</select>
                </label>
                <label class="field">
                  <span>Destination 2</span>
                  <select class="compare-pick" data-slot="1">${'\n                '}${options}</select>
                </label>
                <label class="field">
                  <span>Destination 3 (optional)</span>
                  <select class="compare-pick" data-slot="2">
                    <option value="">None</option>
                    ${options}
                  </select>
                </label>
              </div>
            </div>

            <div class="compare-wrap"><table class="compare-table" id="compare-table"><tbody><tr><td>Loading…</td></tr></tbody></table></div>
            <p class="review-note" id="compare-reviewed"></p>`;

  const script = `  <script type="module">
    const ROWS = [
      ['tuition_band', 'Tuition cost'],
      ['tuition_note', 'Indicative tuition'],
      ['living_band', 'Living cost'],
      ['living_note', 'Indicative living cost'],
      ['popular', 'Popular courses'],
      ['academic', 'Academic requirements'],
      ['english', 'English requirements'],
      ['intakes', 'Main intakes'],
      ['scholarships', 'Scholarships'],
      ['post_study', 'Post-study options'],
      ['process', 'Application process']
    ];
    const esc = s => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

    const data = await (await fetch('/data/compare.json')).json();
    const picks = [...document.querySelectorAll('.compare-pick')];
    picks[0].value = 'australia';
    picks[1].value = 'united-kingdom';

    function render() {
      const chosen = picks.map(p => p.value).filter(Boolean);
      const seen = new Set();
      const unique = chosen.filter(s => !seen.has(s) && seen.add(s));
      const table = document.getElementById('compare-table');
      if (!unique.length) { table.innerHTML = '<tbody><tr><td>Choose a destination to compare.</td></tr></tbody>'; return; }

      const head = '<thead><tr><th scope="col">Compare</th>' + unique.map(s =>
        \`<th scope="col"><a href="\${esc(data.countries[s].url)}">\${esc(data.countries[s].flag)} \${esc(data.countries[s].name)}</a></th>\`
      ).join('') + '</tr></thead>';

      const rows = ROWS.map(([key, label]) => {
        const cells = unique.map(s => {
          const v = data.compare[s][key];
          return \`<td>\${Array.isArray(v) ? v.map(esc).join('<br />') : esc(v)}</td>\`;
        }).join('');
        return \`<tr><th scope="row">\${esc(label)}</th>\${cells}</tr>\`;
      }).join('');

      table.innerHTML = head + '<tbody>' + rows + '</tbody>';
      document.getElementById('compare-reviewed').textContent =
        'Last reviewed: ' + data.reviewed + '. Costs, requirements and post-study rules change — confirm the current position with the official sources linked on each destination page before deciding.';
    }

    picks.forEach(p => p.addEventListener('change', render));
    render();
  </script>
`;

  return {
    title: 'Compare Study Destinations | Costs, Requirements, Intakes | Fly Desire Overseas',
    description: 'Compare study abroad destinations side by side — indicative tuition and living costs, academic and English requirements, intakes, scholarships and application process. Factual comparison, no rankings.',
    canonical: '/compare-countries/',
    active: 'tools',
    maxWidth: '1060px',
    bare: true,
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Find Your Option', url: '/compare-countries/' }, { name: 'Compare Countries', url: '/compare-countries/' }],
    hero: `      <section class="page-hero hero-gradient">
        <div class="container">
          <span class="section-tag">Find Your Option</span>
          <h1>Compare Study Destinations</h1>
          <p>The same facts, side by side, so you can weigh destinations on cost, requirements and timing rather than reputation alone.</p>
        </div>
      </section>`,
    body,
    extraScripts: script
  };
}

export function budgetPage(countries, levels) {
  const options = countries.map(c =>
    `<option value="${esc(c.slug)}">${esc(c.name)}</option>`).join('\n                  ');
  const levelOptions = levels.map(l =>
    `<option value="${esc(l.key)}"${l.key === 'ug' ? ' selected' : ''}>${esc(l.label)}</option>`).join('\n                  ');

  const body = `            <p>A first-year planning estimate for studying abroad: tuition, living costs, application and visa fees, and travel and settling-in costs.</p>
            <p class="tool-note">These are <strong>indicative estimates</strong> for planning only. They are not quotes, not a fee schedule and not the figure any visa authority will apply. Your actual cost depends on the university, the city and the exchange rate on the day.</p>

            <div class="tool-panel">
              <div class="tool-row">
                <label class="field">
                  <span>Destination</span>
                  <select id="budget-country">${'\n                  '}${options}</select>
                </label>
                <label class="field">
                  <span>Study level</span>
                  <select id="budget-level">${'\n                  '}${levelOptions}</select>
                </label>
                <label class="field">
                  <span>Estimate</span>
                  <select id="budget-basis">
                    <option value="low">Lower end</option>
                    <option value="mid" selected>Mid-range</option>
                    <option value="high">Higher end</option>
                  </select>
                </label>
              </div>
            </div>

            <div id="budget-result" class="budget-result"></div>
            <p class="review-note" id="budget-reviewed"></p>

            <div class="country-cta-strip">
              <h3>Want this checked against your actual profile?</h3>
              <p>Send us your marks, English score and budget. A counsellor will tell you which of these destinations is realistic for you — and where the numbers do not add up.</p>
              <div class="cta-row">
                <a class="btn btn-secondary btn-lg" href="/check-my-profile/">Check My Profile – Free</a>
                <a class="btn btn-whatsapp btn-lg" href="https://wa.me/918826947257?text=Hello!%20I%20used%20the%20budget%20calculator%20and%20would%20like%20to%20discuss%20my%20study%20abroad%20budget." target="_blank" rel="noopener noreferrer" data-wa-text="1">Discuss on WhatsApp</a>
              </div>
            </div>`;

  const script = `  <script type="module">
    import { db } from '/firebase-config.js';
    import { doc, getDoc } from 'https://www.gstatic.com/firebasejs/11.7.1/firebase-firestore.js';

    const esc = s => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    const data = await (await fetch('/data/compare.json')).json();

    // An administrator can override every figure from the admin panel; the file is
    // the fallback so the tool still works before anything has been customised.
    let costs = data.compare, reviewed = data.reviewed;
    try {
      const snap = await getDoc(doc(db, 'cost_bands', 'current'));
      if (snap.exists()) {
        const d = snap.data();
        if (d.compare) costs = { ...costs, ...d.compare };
        if (d.reviewed) reviewed = d.reviewed;
      }
    } catch (_) { /* keep the published figures */ }

    const pick = (range, basis) => {
      if (!range) return null;
      const [lo, hi] = range;
      return basis === 'low' ? lo : basis === 'high' ? hi : Math.round((lo + hi) / 2);
    };

    function syncLevels() {
      const slug = document.getElementById('budget-country').value;
      const levelEl = document.getElementById('budget-level');
      const available = costs[slug].costs.tuition;
      [...levelEl.options].forEach(o => { o.disabled = !available[o.value]; });
      if (!available[levelEl.value]) {
        const first = [...levelEl.options].find(o => !o.disabled);
        if (first) levelEl.value = first.value;
      }
    }

    function render() {
      syncLevels();
      const slug = document.getElementById('budget-country').value;
      const level = document.getElementById('budget-level').value;
      const basis = document.getElementById('budget-basis').value;
      const c = costs[slug];
      const meta = data.countries[slug];
      const out = document.getElementById('budget-result');

      const tuitionRange = c.costs.tuition[level];
      if (!tuitionRange) {
        out.innerHTML = \`<p class="muted">We do not publish an indicative figure for that study level in \${esc(meta.name)} yet. <a href="/check-my-profile/">Ask a counsellor</a> and we will work it out with you.</p>\`;
        return;
      }

      const lines = [
        ['Tuition (first year)', pick(tuitionRange, basis)],
        ['Living costs (12 months)', pick(c.costs.living, basis)],
        ['Health / insurance cover', c.costs.insurance],
        ['Application and test fees', c.costs.application],
        ['Visa and immigration fees', c.costs.visa],
        ['Travel and settling in', c.costs.travel]
      ].filter(([, v]) => typeof v === 'number' && v > 0);

      const total = lines.reduce((a, [, v]) => a + v, 0);
      const fmt = n => c.currency + ' ' + n.toLocaleString('en-IN');

      out.innerHTML = \`
        <h2>Estimated first-year budget — \${esc(meta.name)}</h2>
        <table class="budget-table">
          <tbody>
            \${lines.map(([label, v]) => \`<tr><th scope="row">\${esc(label)}</th><td>\${fmt(v)}</td></tr>\`).join('')}
          </tbody>
          <tfoot><tr><th scope="row">Indicative first-year total</th><td>\${fmt(total)}</td></tr></tfoot>
        </table>
        <p class="budget-foot">\${esc(c.tuition_note)}. \${esc(c.living_note)}.</p>
        <p class="budget-foot">Read the full picture on the <a href="\${esc(meta.url)}">\${esc(meta.name)} page</a>, including scholarships that may reduce this.</p>\`;

      document.getElementById('budget-reviewed').textContent =
        'Figures last reviewed: ' + reviewed + '. Indicative estimates only — tuition is set by each university, living costs vary by city, and government fees change. Confirm current figures with the university and the official sources linked on each destination page.';
    }

    ['budget-country', 'budget-level', 'budget-basis'].forEach(id =>
      document.getElementById(id).addEventListener('change', render));
    render();
  </script>
`;

  return {
    title: 'Study Abroad Budget Calculator | First-Year Cost Estimate | Fly Desire Overseas',
    description: 'Estimate the first-year cost of studying abroad — tuition, living costs, insurance, application, visa and travel — for eight destinations. Indicative planning estimates, not quotes.',
    canonical: '/budget-calculator/',
    active: 'tools',
    maxWidth: '880px',
    bare: true,
    breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Find Your Option', url: '/budget-calculator/' }, { name: 'Budget Calculator', url: '/budget-calculator/' }],
    hero: `      <section class="page-hero hero-gradient">
        <div class="container">
          <span class="section-tag">Find Your Option</span>
          <h1>Study Abroad Budget Calculator</h1>
          <p>What a first year abroad realistically costs, before you commit to an application.</p>
        </div>
      </section>`,
    body,
    extraScripts: script
  };
}
