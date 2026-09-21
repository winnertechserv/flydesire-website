// Student-profile pages (Phase 2 §3), part 2: marks, English scores and study gap.
//
// These are the searches students make when they are worried. Answer the worry
// honestly: what is realistic, what is not, and what to do next. No guarantees.

const marksPage = (pct, slug, extra) => ({
  slug,
  url: `/${slug}/`,
  name: `With ${pct}%`,
  title: `Study Abroad With ${pct}% | Realistic Options for Indian Students | Fly Desire Overseas`,
  description: `Study abroad with ${pct} percent: which countries and course levels are realistic, pathway and diploma routes, English requirements, indicative costs and how to strengthen a borderline application.`,
  heading: `Study Abroad With ${pct}%`,
  ...extra
});

export default [
marksPage(55, 'study-abroad-with-55-percent', {
  tagline: 'Fewer doors, but real ones — provided you are willing to consider pathway routes.',
  intro: [
    'At 55%, direct entry to selective universities is generally out of reach, and any consultant who tells you otherwise is selling something. What is genuinely available are pathway routes: foundation years, diplomas, postgraduate diplomas and universities whose published requirement you actually meet.',
    'Requirements are set by individual universities and change. Eligibility always depends on the destination, the institution, current rules and your own circumstances.'
  ],
  sections: [
    { h: 'What is realistically open', l: [
      'Diploma and advanced diploma programmes in Canada, Australia and New Zealand, several of which articulate into a degree.',
      'Universities in the UK, Ireland and Australia whose published entry requirement sits at or below your percentage — these exist, and they are not lesser institutions by definition.',
      'Postgraduate diplomas that convert into a master’s on successful completion.',
      'Foundation and pre-master’s programmes designed for exactly this gap.'
    ]},
    { h: 'What is generally not open', l: [
      'Highly ranked universities with published requirements of 65% and above.',
      'Scholarships based on academic merit.',
      'Regulated professions such as nursing and teaching, which have their own higher thresholds.'
    ]},
    { h: 'How to strengthen the application', l: [
      'A strong English score genuinely helps — IELTS 7.0 changes how a borderline application reads.',
      'Documented work experience, especially relevant to the course.',
      'A statement of purpose that explains the academic record rather than ignoring it.',
      'Choosing a course that follows logically from your degree, instead of an unrelated switch.'
    ]},
    { h: 'A word about cost', p: [
      'Pathway routes add a semester or a year, and that time costs money. Before committing, price the whole route — foundation plus degree — rather than the first stage alone. Our budget calculator gives a first-year estimate; add the extra stage to it.'
    ]}
  ],
  faqs: [
    { q: 'Can I get a student visa with 55%?', a: 'Percentage alone does not decide a visa. Visa officers look at whether you have a genuine offer from a recognised institution, the funds to pay for it, and a study plan that makes sense for your background. A low percentage with an unexplained jump in course level is what draws scrutiny.' },
    { q: 'Will a diploma be wasted time?', a: 'Not if it articulates into a degree, which many in Canada, Australia and New Zealand do. Confirm the articulation in writing before enrolling — how many credits transfer, into which degree, at which university.' },
    { q: 'Should I improve my marks first?', a: 'You cannot change a completed degree, but you can add a professional certification, relevant work experience or a strong English score. Any of those improves the picture more than waiting does.' }
  ]
}),
marksPage(60, 'study-abroad-with-60-percent', {
  tagline: 'The most common profile we see, and a workable one in most destinations.',
  intro: [
    'Sixty percent meets the published minimum at a large number of universities across Australia, Canada, the UK, Ireland and New Zealand. It will not carry a competitive application to a top-ranked institution, but it does not need to.',
    'All requirements below are general and set by individual universities; they change between intakes.'
  ],
  sections: [
    { h: 'What is realistically open', l: [
      'Direct undergraduate and postgraduate entry at a wide range of universities in Australia, Canada, Ireland, New Zealand and the UK.',
      'Most mainstream courses: business, IT, engineering, hospitality, supply chain and analytics with the right background.',
      'Some partial merit scholarships, though the larger awards usually start higher.',
      'Germany and Italy, provided you meet their separate recognition and language requirements.'
    ]},
    { h: 'Where you will struggle', l: [
      'The most selective universities, which typically publish 70% and above.',
      'Regulated fields such as nursing, teaching and some health sciences.',
      'Programmes with named prerequisite subjects you did not take.'
    ]},
    { h: 'Getting the most out of a 60% profile', l: [
      'Apply to a spread — two ambitious, three realistic, one safe.',
      'A good English score materially improves how the application reads.',
      'Pick courses that follow from your degree; unexplained switches weaken otherwise fine applications.',
      'Apply early in the cycle, when more places and more scholarship money are available.'
    ]}
  ],
  faqs: [
    { q: 'Which country is easiest to get into with 60%?', a: 'Australia, Canada, Ireland and New Zealand all have many universities whose published requirements you meet. "Easiest" is the wrong frame though — pick on course content, total cost and where you want to work, then check you meet that university’s requirement.' },
    { q: 'Can I get a scholarship with 60%?', a: 'Some partial awards, yes. The larger merit scholarships generally start above 70%. Budget as though you will not receive one.' },
    { q: 'Is 60% enough for a master’s abroad?', a: 'At many universities, yes — it is at or above a common published minimum. Selective programmes will want more, and some fields check subject-specific marks rather than the overall percentage.' }
  ]
}),
marksPage(65, 'study-abroad-with-65-percent', {
  tagline: 'Enough for a genuinely competitive application, if you apply early and choose well.',
  intro: [
    'At 65% you meet the published requirement for most mainstream universities and become a credible candidate for partial scholarships. The work now is choosing well rather than hunting for anyone who will accept you.',
    'Requirements are set by universities and change; everything here is general information.'
  ],
  sections: [
    { h: 'What is open', l: [
      'Direct entry across Australia, Canada, the UK, Ireland, New Zealand and much of Europe.',
      'A realistic shot at mid-ranked and some higher-ranked universities, depending on the course.',
      'Partial merit scholarships, commonly 10–30% of tuition.',
      'Competitive fields such as data science and engineering, where subject marks matter as much as the overall figure.'
    ]},
    { h: 'What still needs care', l: [
      'The most selective institutions expect 75% and above plus a strong overall profile.',
      'Regulated professions have their own registration requirements on top of admission.',
      'Named prerequisites are checked on your transcript, not inferred from your degree title.'
    ]},
    { h: 'How to convert 65% into a strong outcome', l: [
      'Apply early — scholarship budgets and popular courses go first.',
      'Target 7.0 in IELTS if you can; it widens both university and scholarship options.',
      'Write a statement of purpose that connects your degree, the course and what you intend to do afterwards.',
      'Ask each university directly about automatic merit awards; many are not advertised prominently.'
    ]}
  ],
  faqs: [
    { q: 'Can I get into a top university with 65%?', a: 'Sometimes, for less competitive courses or at universities that weigh the whole application. The most selective programmes will be a stretch. A spread of applications is more productive than fixating on one name.' },
    { q: 'How much scholarship can I expect with 65%?', a: 'Partial awards of roughly 10–30% of tuition are realistic at many universities. Amounts and deadlines change every intake, so confirm in writing and never treat an expected scholarship as part of your budget.' },
    { q: 'Does 65% in engineering equal 65% in commerce?', a: 'Not to every university. Some weigh subject-specific marks, some convert percentages to their own GPA scale, and conversion differs between institutions. Ask how your marks will be assessed for the specific course.' }
  ]
}),
{
  slug: 'study-abroad-after-study-gap',
  url: '/study-abroad-after-study-gap/',
  name: 'After a study gap',
  title: 'Study Abroad After Study Gap | How Gaps Are Assessed | Fly Desire Overseas',
  description: 'Study abroad after a study gap: how universities and visa officers assess gaps, what documentation helps, how long a gap is acceptable, and how to explain it credibly.',
  heading: 'Study Abroad After a Study Gap',
  tagline: 'A gap is not a disqualification. An unexplained gap is the problem.',
  intro: [
    'Study gaps are common and universities abroad are used to them. What matters is whether you can account for the time credibly and document it. A gap spent working, training, caring for family or preparing for exams reads very differently from one with no explanation at all.',
    'How a gap is treated depends on the destination, the institution and current immigration rules, and it is assessed individually.'
  ],
  sections: [
    { h: 'How long is acceptable', p: [
      'There is no universal limit. As a broad pattern, gaps of one to two years are routinely accepted with documentation; three to five years usually needs work experience to support the case; beyond five years, universities look for a clear professional reason to return to study.',
      'Some universities publish their own limit — commonly two years for undergraduate and five for postgraduate entry. Check before applying rather than after a refusal.'
    ]},
    { h: 'What counts as documentation', l: [
      'Employment letters, payslips, contracts or a business registration if you worked or ran a business.',
      'Certificates from professional courses, certifications or language training.',
      'Medical documentation where illness was the reason, shared only to the extent you are comfortable.',
      'Evidence of exam preparation — UPSC, CAT, GATE, competitive exam attempts.',
      'Family responsibility or caregiving, explained plainly in the statement of purpose.'
    ]},
    { h: 'The visa side', p: [
      'Visa officers assess whether you are a genuine student. A gap that is documented, explained and consistent with your course choice is normally fine. What causes refusals is inconsistency — a gap explained one way on the application and another at interview, or a course that has no connection to what you did during the gap.'
    ]},
    { h: 'Writing about it', l: [
      'State the period plainly. Do not hide it or hope it is not noticed — transcripts carry dates.',
      'Explain what you did and what you learned from it.',
      'Connect it to the course you are applying for.',
      'Keep it brief and factual; two or three sentences usually does the job.'
    ]}
  ],
  faqs: [
    { q: 'Is a 5-year study gap too long?', a: 'Not automatically, but it needs a clear professional reason and documentation. Many universities accept longer gaps for postgraduate study where you have been working in a related field. Some publish a limit, so check the specific university.' },
    { q: 'Will a study gap cause a visa refusal?', a: 'Not by itself. Refusals tend to follow from gaps that are undocumented, inconsistently explained, or paired with a course choice that does not follow from your background. A documented gap with a coherent plan is normal.' },
    { q: 'Do I need to show work experience during the gap?', a: 'It helps considerably, particularly for longer gaps, but it is not the only acceptable explanation. Study, training, illness and family responsibility are all legitimate — what matters is that you can evidence and explain it.' },
    { q: 'Should I hide a short gap?', a: 'No. Dates on transcripts make gaps visible, and an inconsistency discovered later is far more damaging than the gap itself.' }
  ]
}
];
