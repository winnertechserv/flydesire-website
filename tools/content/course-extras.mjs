// Phase 2 §4 additions to every course page: career areas the course leads toward,
// further-study options, and the student guides most relevant to it.
//
// Career areas describe where graduates typically work. They are not a promise of
// employment — hiring depends on the market, the individual and visa rules.

export const EXTRAS = {
  mba: {
    careers: [
      'General management and operations roles',
      'Consulting and strategy',
      'Product and programme management',
      'Banking, corporate finance and investment roles',
      'Marketing and brand leadership',
      'Family business and entrepreneurship'
    ],
    further_study: [
      'Executive education and specialised leadership programmes',
      'Professional finance qualifications such as CFA, taken alongside or after',
      'A doctorate (DBA or PhD) for those moving toward research or teaching'
    ],
    profiles: ['study-abroad-after-bba', 'study-abroad-after-bcom', 'study-abroad-after-btech']
  },
  'data-science': {
    careers: [
      'Data scientist and machine learning engineer',
      'Data analyst and business intelligence roles',
      'Data engineering and analytics platform work',
      'Quantitative analysis in finance and insurance',
      'Research roles in industry and academia'
    ],
    further_study: [
      'PhD in machine learning, statistics or computational science, often funded',
      'Specialist certifications in cloud and data platforms',
      'A second master’s in a domain such as health or finance for applied roles'
    ],
    profiles: ['study-abroad-after-btech', 'study-abroad-after-bsc', 'study-abroad-after-bcom']
  },
  'computer-science': {
    careers: [
      'Software engineering and backend development',
      'Cloud, DevOps and platform engineering',
      'Mobile and web application development',
      'Systems, networking and distributed systems roles',
      'Technical product and solutions roles'
    ],
    further_study: [
      'PhD in computer science, frequently funded through assistantships',
      'Specialisation into machine learning, security or distributed systems',
      'Vendor certifications in cloud platforms alongside the degree'
    ],
    profiles: ['study-abroad-after-btech', 'study-abroad-after-bsc', 'study-abroad-after-12th']
  },
  nursing: {
    careers: [
      'Registered nursing in hospitals and community settings, subject to registration',
      'Aged care, mental health and paediatric specialisations',
      'Clinical nurse educator and practice development roles',
      'Health administration and quality roles',
      'Public health and community health programmes'
    ],
    further_study: [
      'Postgraduate specialisation such as critical care, oncology or midwifery',
      'Nurse practitioner qualifications where the regulator permits',
      'Master of Public Health or Health Administration for non-clinical paths'
    ],
    profiles: ['study-abroad-after-bsc', 'study-abroad-with-ielts-6', 'study-abroad-after-study-gap']
  },
  cybersecurity: {
    careers: [
      'Security analyst and security operations centre roles',
      'Penetration testing and offensive security',
      'Security engineering and cloud security',
      'Governance, risk and compliance',
      'Incident response and digital forensics'
    ],
    further_study: [
      'Industry certifications such as OSCP, CISSP or cloud security credentials',
      'PhD in security, cryptography or privacy',
      'Specialisation into cloud, industrial control systems or forensics'
    ],
    profiles: ['study-abroad-after-btech', 'study-abroad-after-bsc']
  },
  'business-analytics': {
    careers: [
      'Business analyst and insight analyst roles',
      'Marketing and customer analytics',
      'Supply chain and operations analytics',
      'Financial planning and analysis',
      'Consulting roles with an analytics focus'
    ],
    further_study: [
      'A more technical master’s or conversion into data science',
      'Professional certifications in visualisation and cloud analytics platforms',
      'An MBA later, once you have management experience'
    ],
    profiles: ['study-abroad-after-bcom', 'study-abroad-after-bba', 'study-abroad-after-btech']
  },
  'artificial-intelligence': {
    careers: [
      'Machine learning engineering',
      'Applied research in industry labs',
      'Computer vision and natural language processing roles',
      'MLOps and model deployment engineering',
      'Data science roles with a modelling focus'
    ],
    further_study: [
      'PhD in machine learning or a related field, often funded',
      'Specialisation into robotics, vision, language or reinforcement learning',
      'Domain master’s combining AI with health, finance or engineering'
    ],
    profiles: ['study-abroad-after-btech', 'study-abroad-after-bsc']
  },
  'mechanical-engineering': {
    careers: [
      'Design and product development engineering',
      'Manufacturing and production engineering',
      'Automotive, aerospace and energy sector roles',
      'Maintenance, reliability and plant engineering',
      'Quality, testing and simulation roles'
    ],
    further_study: [
      'PhD or research master’s in a specialisation such as thermal, materials or robotics',
      'Chartered engineer status through the relevant professional body',
      'Engineering management for those moving toward leadership'
    ],
    profiles: ['study-abroad-after-btech', 'study-abroad-with-60-percent']
  },
  'hospitality-management': {
    careers: [
      'Hotel and resort operations management',
      'Food and beverage management',
      'Events, conferences and venue management',
      'Revenue management and hospitality analytics',
      'Tourism boards, travel operators and cruise lines'
    ],
    further_study: [
      'Specialisation in revenue management or hospitality real estate',
      'An MBA after several years of operational experience',
      'Professional certifications in revenue and asset management'
    ],
    profiles: ['study-abroad-after-12th', 'study-abroad-with-55-percent', 'study-abroad-with-60-percent']
  }
};
