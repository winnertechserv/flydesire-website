// Course categories (§9) and the detailed pages for the highest-intent courses.

export const CATEGORIES = [
  {
    name: 'Business & Management',
    slug: 'business-management',
    blurb: 'Broad, portable degrees that suit students aiming at management, consulting, finance or their own venture.',
    courses: ['MBA', 'Business Analytics', 'Finance', 'Accounting', 'International Business', 'Management']
  },
  {
    name: 'IT & Technology',
    slug: 'it-technology',
    blurb: 'The largest destination for Indian students abroad, and the most sensitive to your quantitative background.',
    courses: ['Computer Science', 'Artificial Intelligence', 'Data Science', 'Cybersecurity', 'Software Engineering']
  },
  {
    name: 'Engineering',
    slug: 'engineering',
    blurb: 'Accredited degrees with strong industry links; accreditation matters if you intend to practise professionally.',
    courses: ['Mechanical Engineering', 'Civil Engineering', 'Electrical Engineering', 'Mechatronics']
  },
  {
    name: 'Healthcare & Life Sciences',
    slug: 'healthcare-life-sciences',
    blurb: 'Regulated fields where registration requirements, not just admission requirements, decide what you can do after graduating.',
    courses: ['Nursing', 'Biomedical Science', 'Public Health', 'Healthcare Management']
  },
  {
    name: 'Hospitality & Tourism',
    slug: 'hospitality-tourism',
    blurb: 'Placement-heavy programmes where the internship component is often worth more than the classroom hours.',
    courses: ['Hospitality Management', 'Tourism Management', 'Hotel Management']
  }
];

export const COURSES = [
{
  name: 'MBA', slug: 'mba', url: '/courses/mba/', category: 'Business & Management',
  title: 'MBA Abroad | Entry Requirements, Costs and Countries | Fly Desire Overseas',
  description: 'MBA abroad for Indian students: who it suits, work experience and GMAT requirements, indicative costs by country, intakes and FAQs. Free profile assessment by Fly Desire Overseas.',
  tagline: 'A general management degree that rewards work experience — and penalises applying too early.',
  overview: [
    'An MBA is a general management qualification aimed at people who already have some professional experience and want to move into broader or more senior roles. It is not a first degree in business, and it is not the fastest route into a technical job.',
    'The single biggest determinant of value is timing. Most strong programmes expect two to five years of work experience, and students who apply straight after graduation often find both admission and post-MBA recruitment harder.',
    'Formats vary: one-year MBAs (common in the UK, Ireland and parts of Europe) cost less and get you back to work sooner; two-year MBAs (common in the USA) include an internship that many students use to change industry.'
  ],
  background: [
    'A bachelor’s degree in any discipline — engineering, commerce, science and arts graduates are all well represented.',
    'Typically two to five years of full-time work experience; some programmes accept less, and a few accept none, but the classroom value drops without it.',
    'Evidence of progression or responsibility at work matters more than the employer’s brand.',
    'Applicants without work experience are usually better served by a specialised master’s in management, finance or analytics.'
  ],
  countries: ['United Kingdom', 'United States', 'Australia', 'Canada', 'Ireland', 'Italy'],
  requirements: [
    'A recognised bachelor’s degree, with universities publishing a minimum percentage or GPA.',
    'GMAT or GRE is required by some programmes and waived by many, often based on work experience or academic record.',
    'English: commonly IELTS 6.5 overall with no band below 6.0, higher at more selective schools.',
    'Essays, a CV and professional references carry substantial weight; two strong references beat four generic ones.',
    'Some schools interview shortlisted candidates.'
  ],
  costs: [
    'United Kingdom: roughly GBP 20,000 to GBP 45,000 for a one-year MBA, with the best-known schools well above that.',
    'United States: roughly USD 45,000 to USD 90,000 per year at established programmes.',
    'Australia: roughly AUD 40,000 to AUD 70,000 for the programme.',
    'Canada and Ireland: roughly CAD 35,000 to CAD 70,000 and EUR 20,000 to EUR 35,000 respectively.',
    'Model total cost including living expenses and lost earnings, not tuition alone.'
  ],
  faqs: [
    { q: 'Can I do an MBA without work experience?', a: 'Some programmes accept fresh graduates, but an MBA is built around drawing on students’ professional experience, and recruiters hiring MBAs generally expect it. If you have no experience yet, a specialised master’s in management, finance or analytics is usually the better investment.' },
    { q: 'Do I need GMAT for an MBA abroad?', a: 'Not always. Many universities waive GMAT or GRE based on work experience or academic performance, while more selective schools still require it. Check each programme for your intake rather than assuming.' },
    { q: 'Is a one-year MBA as good as a two-year MBA?', a: 'For students who want to accelerate within their existing industry, a one-year MBA is efficient and cheaper. A two-year MBA with a summer internship is usually better if you intend to switch industry or country, because the internship is the switching mechanism.' },
    { q: 'Will an MBA abroad guarantee a job?', a: 'No. It improves access to certain roles and networks, but hiring depends on your experience, the local job market, visa rules and your own effort. Treat any promise of guaranteed employment as a warning sign.' }
  ]
},
{
  name: 'Data Science', slug: 'data-science', url: '/courses/data-science/', category: 'IT & Technology',
  title: 'MSc Data Science Abroad | Entry Requirements and Costs | Fly Desire Overseas',
  description: 'Study Data Science abroad: who it suits, mathematics and programming prerequisites, entry requirements, indicative costs by country and FAQs for Indian students.',
  tagline: 'Quantitative, competitive and prerequisite-heavy — check the maths requirement before anything else.',
  overview: [
    'Data Science master’s programmes combine statistics, programming and machine learning with applied project work. They are among the most popular choices for Indian students and among the most demanding in terms of prerequisites.',
    'The critical check is mathematical: most programmes expect prior study in linear algebra, probability and statistics, and some test this explicitly. Programmes that accept students without that background usually include a longer foundation phase.',
    'Course titles are not standardised. Compare module lists, not names — some "data science" degrees are statistics-heavy, others are essentially applied computing or business analytics.'
  ],
  background: [
    'Engineering, computer science, mathematics, statistics, physics or economics degrees are the most common routes.',
    'Commerce and life science graduates are accepted by some programmes, usually where they can show quantitative coursework.',
    'Programming ability in Python or R is expected or assumed by most programmes.',
    'Work experience in analytics, reporting or engineering strengthens an application but rarely replaces the maths prerequisite.'
  ],
  countries: ['United Kingdom', 'United States', 'Ireland', 'Canada', 'Australia', 'Germany'],
  requirements: [
    'A relevant bachelor’s degree with a competitive GPA; quantitative modules are checked closely.',
    'Demonstrated mathematics and programming background, sometimes as named prerequisite subjects.',
    'English: commonly IELTS 6.5 overall with no band below 6.0, varying by university.',
    'GRE is required by some US programmes and optional or waived at many.',
    'A portfolio or project work is not usually required but strengthens borderline applications.'
  ],
  costs: [
    'United Kingdom: roughly GBP 20,000 to GBP 35,000 for a one-year master’s.',
    'United States: roughly USD 30,000 to USD 60,000 per year.',
    'Ireland: roughly EUR 15,000 to EUR 26,000 for the programme.',
    'Canada and Australia: roughly CAD 25,000 to CAD 45,000 and AUD 35,000 to AUD 55,000 per year.',
    'Germany: low or no tuition at public universities, with living costs the main expense.'
  ],
  faqs: [
    { q: 'Can I study Data Science without a computer science degree?', a: 'Often yes, if your degree included substantial mathematics or statistics and you can demonstrate programming ability. Programmes vary considerably in how strictly they enforce prerequisites — read the entry requirements for each one.' },
    { q: 'Data Science or Business Analytics — which should I choose?', a: 'Data Science is more technical and mathematical; Business Analytics is closer to decision-making and usually lighter on theory. Compare module lists and ask yourself which kind of work you want to be doing day to day.' },
    { q: 'Is Data Science still in demand?', a: 'Demand remains substantial but the field has matured, and employers increasingly expect demonstrable engineering skills alongside modelling. Graduates with strong programming, data engineering and communication skills compete far better than those with coursework alone.' },
    { q: 'Do I need GRE for a Data Science master’s?', a: 'For most UK, Irish, Australian and Canadian programmes, no. Some US programmes require it, though many have made it optional. Check per programme and per intake.' }
  ]
},
{
  name: 'Computer Science', slug: 'computer-science', url: '/courses/computer-science/', category: 'IT & Technology',
  title: 'MS Computer Science Abroad | Entry Requirements and Costs | Fly Desire Overseas',
  description: 'Study Computer Science abroad: conversion versus specialist routes, entry requirements, indicative costs by country, intakes and FAQs for Indian students.',
  tagline: 'The broadest technology degree, with genuine conversion routes for non-CS graduates.',
  overview: [
    'Computer Science master’s programmes come in two distinct forms: specialist degrees for students who already hold a computing degree, and conversion degrees designed for graduates of other disciplines. Applying to the wrong one is the most common mistake.',
    'Specialist programmes let you concentrate in areas such as distributed systems, machine learning, software engineering or security. Conversion programmes cover programming, data structures, databases and systems from the ground up, usually over a longer period.',
    'Accreditation is less important here than course content and the university’s links with employers — read the module list and the project or placement options.'
  ],
  background: [
    'Specialist routes: a bachelor’s degree in computer science, IT, or a closely related engineering discipline.',
    'Conversion routes: any bachelor’s degree, sometimes with a quantitative requirement.',
    'Prior programming experience is expected for specialist entry and helpful but not required for conversion entry.',
    'Working software developers frequently use a specialist master’s to move into a specific domain rather than to enter the field.'
  ],
  countries: ['United States', 'United Kingdom', 'Ireland', 'Canada', 'Germany', 'Australia'],
  requirements: [
    'A recognised bachelor’s degree meeting the programme’s stated minimum grade.',
    'Named prerequisite subjects for specialist entry — commonly programming, data structures and discrete mathematics.',
    'English: commonly IELTS 6.5 overall, or TOEFL iBT 90 or so for US programmes.',
    'GRE required by some US universities, optional or waived at many others.',
    'A statement of purpose that names the specialisation and why it follows from your background.'
  ],
  costs: [
    'United States: roughly USD 25,000 to USD 60,000 per year, depending heavily on public or private.',
    'United Kingdom: roughly GBP 18,000 to GBP 38,000 for a one-year master’s.',
    'Ireland: roughly EUR 15,000 to EUR 28,000 for the programme.',
    'Germany: low or no tuition at public universities; strong technical depth.',
    'Canada and Australia: roughly CAD 20,000 to CAD 45,000 and AUD 35,000 to AUD 55,000 per year.'
  ],
  faqs: [
    { q: 'I am not from a computing background — can I still do an MS in Computer Science?', a: 'Yes, through a conversion or "CS for non-CS graduates" programme. These are designed for exactly that and are widely available in the UK and Ireland. Specialist programmes will usually require prior computing study.' },
    { q: 'Which country is best for computer science?', a: 'The USA has the deepest research base and the largest employer market; the UK and Ireland offer one-year degrees; Germany offers technical depth at very low tuition. The right answer depends on your budget, your marks and where you want to work.' },
    { q: 'Does the university ranking matter for tech jobs?', a: 'Less than in some fields. Employers weigh demonstrable skills, projects and internships heavily. A mid-ranked university with good industry links and a placement year can serve you better than a higher-ranked one without them.' },
    { q: 'Should I take a placement or co-op option?', a: 'If it is available and you can afford the extra time, usually yes. Local work experience is the single most useful thing you can add to a foreign degree when applying for jobs in that country.' }
  ]
},
{
  name: 'Nursing', slug: 'nursing', url: '/courses/nursing/', category: 'Healthcare & Life Sciences',
  title: 'Study Nursing Abroad | Registration, Entry Requirements and Costs | Fly Desire Overseas',
  description: 'Study Nursing abroad: registration requirements that decide whether you can practise, English score expectations, entry requirements, indicative costs by country and FAQs for Indian students.',
  tagline: 'A regulated profession — registration rules matter more than admission rules.',
  overview: [
    'Nursing is different from most courses on this site: admission to a programme is only half the question. Whether you can practise afterwards depends on the professional regulator in that country, which sets its own registration requirements, English standards and, often, bridging or competency assessments.',
    'Indian nursing graduates commonly take one of two routes: a postgraduate qualification abroad, or direct registration with the regulator followed by employment. Which is appropriate depends on your qualification, your experience and the country.',
    'English requirements for nursing registration are typically higher than for university admission — often the deciding constraint, and worth checking before anything else.'
  ],
  background: [
    'A recognised nursing qualification — GNM, B.Sc Nursing or Post Basic B.Sc Nursing — for registration-focused routes.',
    'Clinical experience is frequently required by both employers and regulators.',
    'For non-nursing graduates, a small number of pre-registration or accelerated programmes exist, with limited international seats.',
    'Registration with the Indian Nursing Council and documentation of clinical hours are usually needed for credential verification.'
  ],
  countries: ['United Kingdom', 'Australia', 'Canada', 'New Zealand', 'Ireland'],
  requirements: [
    'Academic: a recognised nursing qualification with the grades stated by the university or regulator.',
    'English: nursing regulators typically require higher scores than universities — for example IELTS 7.0 overall with specified minimum bands, or the OET at the equivalent grade. Confirm the current requirement with the regulator itself.',
    'Credential verification and, in some countries, a competency or objective structured clinical examination.',
    'Police clearance, health checks and immunisation records.',
    'Places on clinical programmes are limited and allocated early.'
  ],
  costs: [
    'United Kingdom: roughly GBP 14,000 to GBP 25,000 per year for nursing-related postgraduate study, plus registration and test fees.',
    'Australia: roughly AUD 30,000 to AUD 45,000 per year.',
    'Canada: roughly CAD 20,000 to CAD 40,000 per year.',
    'New Zealand and Ireland: roughly NZD 30,000 to NZD 45,000 and EUR 13,000 to EUR 25,000 per year.',
    'Budget separately for regulator fees, English tests, credential verification and any bridging programme.'
  ],
  faqs: [
    { q: 'Can I work as a nurse abroad with an Indian nursing degree?', a: 'Often yes, but only after meeting the destination country’s registration requirements, which usually include credential verification, an English test at a higher score than universities require, and sometimes a competency assessment or bridging programme. Registration is granted by the regulator, not by a university or an agent.' },
    { q: 'What English score do I need for nursing registration?', a: 'Higher than for university admission — commonly around IELTS 7.0 overall with minimum bands in each component, or an equivalent OET grade. The exact requirement is set by each regulator and changes, so check the regulator’s own website.' },
    { q: 'Is it better to study nursing abroad or register directly?', a: 'It depends on your qualification and experience. Direct registration can be faster and cheaper if your qualification is accepted; a postgraduate programme can help if it is not, or if you want to specialise. An honest assessment of your documents should come before either.' },
    { q: 'Does a nursing course guarantee a job or a visa?', a: 'No. Health systems recruit according to their own needs, and both employment and immigration outcomes depend on registration, current rules and individual eligibility. Anyone guaranteeing a nursing job abroad is not being straight with you.' }
  ]
},
{
  name: 'Cybersecurity', slug: 'cybersecurity', url: '/courses/cybersecurity/', category: 'IT & Technology',
  title: 'MSc Cybersecurity Abroad | Entry Requirements and Costs | Fly Desire Overseas',
  description: 'Study Cybersecurity abroad: technical versus governance routes, entry requirements, indicative costs by country and FAQs for Indian students planning a security career.',
  tagline: 'Two very different degrees share this name — technical security and security governance.',
  overview: [
    'Cybersecurity master’s programmes split broadly into technical degrees — cryptography, network security, reverse engineering, secure development — and management degrees covering governance, risk and compliance. Both are legitimate; they lead to different jobs.',
    'Technical programmes expect a computing background and comfort with networks, operating systems and programming. Governance-oriented programmes accept a wider range of graduates, including from business and law.',
    'Employers in this field weigh demonstrable skill heavily. Lab work, capture-the-flag experience and recognised certifications alongside the degree make a visible difference.'
  ],
  background: [
    'Technical routes: computer science, IT or a related engineering degree, with networking and programming exposure.',
    'Governance routes: any bachelor’s degree, often with some IT or audit exposure preferred.',
    'Existing certifications such as CompTIA Security+ or equivalents strengthen an application.',
    'Working IT professionals frequently use this degree to specialise rather than to enter the industry.'
  ],
  countries: ['United Kingdom', 'United States', 'Australia', 'Ireland', 'Canada'],
  requirements: [
    'A recognised bachelor’s degree meeting the stated minimum grade.',
    'Named prerequisites for technical programmes — commonly networking, operating systems and programming.',
    'English: commonly IELTS 6.5 overall with no band below 6.0.',
    'Some countries restrict certain security-related research areas for international students; check if you intend to pursue research.',
    'A statement of purpose that distinguishes clearly between the technical and governance paths.'
  ],
  costs: [
    'United Kingdom: roughly GBP 18,000 to GBP 35,000 for a one-year master’s.',
    'United States: roughly USD 30,000 to USD 55,000 per year.',
    'Australia: roughly AUD 35,000 to AUD 55,000 per year.',
    'Ireland and Canada: roughly EUR 15,000 to EUR 26,000 and CAD 25,000 to CAD 45,000 respectively.',
    'Budget for certification exams alongside tuition — they are often what employers screen on first.'
  ],
  faqs: [
    { q: 'Do I need a computer science degree for a cybersecurity master’s?', a: 'For technical programmes, usually yes or close to it. Governance, risk and compliance programmes accept a much wider range of backgrounds. Read the module list to work out which type a programme actually is.' },
    { q: 'Are certifications better than a master’s degree?', a: 'They answer different questions. Certifications demonstrate specific operational skills and are often what employers screen on; a master’s provides depth and, for international students, a study visa route. Many graduates do both.' },
    { q: 'Is cybersecurity a good field for job prospects?', a: 'Demand has been consistently strong, but entry-level competition is real and employers look for demonstrable hands-on ability. Lab work, home projects and internships matter as much as the transcript.' },
    { q: 'Can international students work in security roles abroad?', a: 'In most private-sector roles, yes, subject to visa and work authorisation rules. Some government and defence-related positions are restricted to citizens or require security clearance, which international graduates generally cannot obtain.' }
  ]
}
];
