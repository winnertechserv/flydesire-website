/**
 * Structured, comparable facts per destination — the data behind the country
 * comparison tool (§7) and the budget calculator (§8).
 *
 * Deliberately factual and banded. No "best country" ranking, no scores, no implied
 * outcome: the brief rules those out, and any ranking would be our opinion dressed
 * as data.
 *
 * Cost figures are indicative planning bands, not quotes. An administrator can
 * override them from the admin panel (Costs tab), which also carries the review date
 * shown to students. Keep `REVIEWED` in step with any edit here.
 */
export const REVIEWED = '21 September 2026';

export const COMPARE = {
  australia: {
    currency: 'AUD',
    tuition_band: 'High',
    living_band: 'High',
    tuition_note: 'AUD 25,000–50,000 a year, discipline dependent',
    living_note: 'AUD 18,000–30,000 a year; Sydney and Melbourne highest',
    popular: ['Business & Accounting', 'IT & Data', 'Engineering', 'Nursing', 'Hospitality'],
    academic: 'Class 12 or a bachelor’s degree meeting the published course score',
    english: 'IELTS 6.0–6.5 typical; higher for nursing and teaching',
    intakes: 'February and July; some November starts',
    scholarships: 'Common institutional merit awards, usually partial fee reductions',
    post_study: 'Temporary Graduate visa for eligible graduates; duration depends on qualification, field and location, subject to current rules',
    process: 'Offer → accept and pay deposit → CoE → OSHC → Subclass 500 application',
    costs: {
      tuition: { diploma: [12000, 22000], ug: [25000, 48000], pg: [26000, 55000] },
      living: [18000, 30000], application: 600, visa: 1600, travel: 1800, insurance: 2500
    }
  },
  'united-kingdom': {
    currency: 'GBP',
    tuition_band: 'Moderate to high',
    living_band: 'Moderate to high',
    tuition_note: 'GBP 14,000–38,000; most master’s are a single year',
    living_note: 'GBP 11,000–20,000 a year; London well above other cities',
    popular: ['MBA & Finance', 'Computer Science', 'Engineering Management', 'Public Health', 'Law'],
    academic: 'Class 12 for undergraduate; bachelor’s at the stated 2:1 or 2:2 equivalent for postgraduate',
    english: 'IELTS for UKVI 6.0–6.5 typical, set per course',
    intakes: 'September/October and January/February',
    scholarships: 'Institutional awards GBP 2,000–10,000; Chevening separate and highly competitive',
    post_study: 'Graduate Route for eligible graduates, subject to Home Office rules at the time',
    process: 'Apply (UCAS or direct) → offer → deposit → CAS → Student visa with maintenance funds',
    costs: {
      tuition: { ug: [14000, 38000], pg: [14000, 35000] },
      living: [11000, 20000], application: 0, visa: 490, travel: 550, insurance: 1035
    }
  },
  canada: {
    currency: 'CAD',
    tuition_band: 'Moderate',
    living_band: 'Moderate',
    tuition_note: 'CAD 15,000–45,000; college diplomas at the lower end',
    living_note: 'CAD 13,000–26,000 a year; Toronto and Vancouver highest',
    popular: ['Business & Supply Chain', 'IT & Analytics', 'Engineering Technology', 'Healthcare', 'Hospitality'],
    academic: 'Class 12 for college and undergraduate; bachelor’s or three-year diploma for postgraduate certificates',
    english: 'IELTS 6.0–6.5 typical; check the current Student Direct Stream position if it applies',
    intakes: 'September, January and May',
    scholarships: 'Entrance awards at universities; colleges offer smaller reductions',
    post_study: 'Post-Graduation Work Permit for eligible programmes at eligible institutions; criteria have tightened and continue to change',
    process: 'Offer from a Designated Learning Institution → deposit → provincial attestation where required → study permit',
    costs: {
      tuition: { diploma: [15000, 25000], ug: [20000, 45000], pg: [18000, 45000] },
      living: [13000, 26000], application: 150, visa: 235, travel: 900, insurance: 800
    }
  },
  'united-states': {
    currency: 'USD',
    tuition_band: 'High',
    living_band: 'Moderate to high',
    tuition_note: 'USD 8,000 at community colleges to USD 65,000 at private universities',
    living_note: 'USD 12,000–33,000 a year depending heavily on the city',
    popular: ['Computer Science & AI', 'Engineering', 'Business Analytics', 'Public Health', 'Economics'],
    academic: 'Class 12 with essays and recommendations; four-year bachelor’s commonly expected for postgraduate, though many accept three-year degrees',
    english: 'TOEFL iBT 79–100 or IELTS 6.5–7.0, set per university',
    intakes: 'Fall (August/September), Spring (January), limited Summer',
    scholarships: 'Merit awards and graduate assistantships; funding decided by departments',
    post_study: 'Optional Practical Training for eligible graduates, with a STEM extension where eligible, subject to current rules',
    process: 'Apply → admission → I-20 → SEVIS fee → DS-160 → consular interview',
    costs: {
      tuition: { diploma: [8000, 15000], ug: [22000, 60000], pg: [25000, 60000] },
      living: [12000, 33000], application: 700, visa: 545, travel: 900, insurance: 2200
    }
  },
  germany: {
    currency: 'EUR',
    tuition_band: 'Low',
    living_band: 'Moderate',
    tuition_note: 'No general tuition at most public universities; semester contribution EUR 150–400',
    living_note: 'EUR 11,000–14,500 a year; blocked account amount set by the authorities',
    popular: ['Mechanical & Automotive', 'Electrical & Mechatronics', 'Computer Science', 'Renewable Energy', 'Management'],
    academic: 'Recognition via anabin; many Indian applicants need a Studienkolleg or one completed year of an Indian degree',
    english: 'IELTS 6.0–6.5 for English-taught programmes; TestDaF or DSH for German-taught',
    intakes: 'Winter (October) and Summer (April), with strict deadlines',
    scholarships: 'DAAD and Deutschlandstipendium; limited for non-EU students',
    post_study: 'Residence permit to seek qualified employment after graduating, on application and subject to the rules in force',
    process: 'anabin check → APS → uni-assist or direct application → blocked account → national visa',
    costs: {
      tuition: { ug: [0, 1500], pg: [0, 3000] },
      living: [11000, 14500], application: 100, visa: 75, travel: 500, insurance: 1400
    }
  },
  italy: {
    currency: 'EUR',
    tuition_band: 'Low',
    living_band: 'Low to moderate',
    tuition_note: 'EUR 900–4,000 at public universities, commonly scaled to declared family income',
    living_note: 'EUR 8,000–14,000 a year; Milan and Rome highest',
    popular: ['Design & Fashion', 'Architecture', 'Management Engineering', 'Economics', 'Computer Science'],
    academic: 'Class 12 with required schooling years; entrance test or portfolio for some courses',
    english: 'IELTS 5.5–6.5 for English-taught programmes; B2 Italian for Italian-taught',
    intakes: 'September/October, with application windows closing months earlier',
    scholarships: 'Regional right-to-study (DSU) awards can cover fees, housing and a stipend',
    post_study: 'Permit conversion to seek work for a defined period, subject to rules and quotas in force',
    process: 'University application → Universitaly pre-enrolment → document verification → national visa → residence permit',
    costs: {
      tuition: { ug: [900, 4000], pg: [900, 4000] },
      living: [8000, 14000], application: 50, visa: 50, travel: 450, insurance: 300
    }
  },
  ireland: {
    currency: 'EUR',
    tuition_band: 'Moderate',
    living_band: 'Moderate to high',
    tuition_note: 'EUR 12,000–26,000; most master’s run a single year',
    living_note: 'EUR 11,000–20,000 a year; Dublin accommodation is scarce and expensive',
    popular: ['Computer Science & Data', 'Pharmaceutical Science', 'Business Analytics', 'Engineering', 'Hospitality'],
    academic: 'Class 12 through the CAO for undergraduate; bachelor’s at the stated equivalent for postgraduate',
    english: 'IELTS 6.5 typical with no band below 6.0',
    intakes: 'September, with limited January entry',
    scholarships: 'Government of Ireland awards are limited; universities offer partial fee reductions',
    post_study: 'Third Level Graduate Programme for eligible graduates; duration depends on the award level and current policy',
    process: 'Apply → offer → pay fees → private medical insurance → visa or preclearance → register on arrival',
    costs: {
      tuition: { ug: [12000, 25000], pg: [13000, 26000] },
      living: [11000, 20000], application: 50, visa: 60, travel: 500, insurance: 500
    }
  },
  'new-zealand': {
    currency: 'NZD',
    tuition_band: 'Moderate to high',
    living_band: 'Moderate to high',
    tuition_note: 'NZD 26,000–48,000; PhD candidates commonly pay domestic rates',
    living_note: 'NZD 15,000–26,000 a year; Auckland and Wellington highest',
    popular: ['IT & Software', 'Business & Supply Chain', 'Engineering', 'Nursing & Health', 'Agriculture'],
    academic: 'Class 12 meeting the published requirement; bachelor’s with a competitive GPA for postgraduate',
    english: 'IELTS 6.0 undergraduate, 6.5 postgraduate, higher for health and teaching',
    intakes: 'February and July',
    scholarships: 'Institutional excellence awards; government scholarships limited',
    post_study: 'Post-study work visa depends on the qualification level, field and current rules — not every course qualifies',
    process: 'Offer of place → deposit → insurance → student visa with proof of funds',
    costs: {
      tuition: { diploma: [18000, 26000], ug: [26000, 40000], pg: [28000, 48000] },
      living: [15000, 26000], application: 0, visa: 750, travel: 1400, insurance: 700
    }
  }
};

/** Study levels offered by the calculator, in the order students think about them. */
export const LEVELS = [
  { key: 'diploma', label: 'Diploma / Certificate' },
  { key: 'ug', label: "Bachelor's degree" },
  { key: 'pg', label: "Master's / Postgraduate" }
];
