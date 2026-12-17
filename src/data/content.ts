export interface StatMetric {
  label: string;
  value: string;
  detail: string;
}

export interface Pillar {
  index: string;
  title: string;
  description: string;
}

export interface ProgrammeItem {
  index: string;
  title: string;
  description: string;
  track: 'safety' | 'climate';
  entity: string;
}

export interface ImpactRow {
  objectiveArea: string;
  measurableGoal: string;
  impactMeasurement: string;
  category: 'Safety' | 'Equipment' | 'Community';
}

export interface PartnerReason {
  index: string;
  title: string;
  description: string;
}

export const BRAND_LOGO_PATH = '/assets/aistudio/Ikhaka_Le_Africa_Vertical_Logo_7eca8941.png';
export const HORIZONTAL_LOGO_PATH = '/assets/aistudio/Ikhaka_Le_Africa_Horizontal_Logo__TBG__263f5540.png';
export const LAHABITAT_LOGO_PATH = '/assets/aistudio/Lahabitat_Foundation_Logo_1_4ceb1577.png';

export const HERO_STATS: StatMetric[] = [
  {
    label: 'Volunteers Trained',
    value: '100',
    detail: 'Security grades cohort',
  },
  {
    label: 'Homes Protected',
    value: '20',
    detail: 'Zwide alarms (UK-sponsored)',
  },
  {
    label: 'Crime Reduction Goal',
    value: '10%',
    detail: '2-year target in focus areas',
  },
  {
    label: 'SARS PBO Status',
    value: '18A',
    detail: 'Tax-deductible donations',
  },
];

export const FOUR_PILLARS: Pillar[] = [
  {
    index: '01',
    title: 'Protect',
    description:
      'Equipping volunteer safety patrollers and preparing informal settlements against crime, shack fires, floods, and severe weather.',
  },
  {
    index: '02',
    title: 'Empower',
    description:
      'Placing residents, local youth, and volunteers at the centre of safety and environmental solutions through training and community engagement.',
  },
  {
    index: '03',
    title: 'Sustain',
    description:
      'Restoring local ecosystems, improving waste management, and building long-term partnerships with government, business, and civil society.',
  },
  {
    index: '04',
    title: 'Community-Led',
    description:
      'Sustainable change is strongest when communities are active participants and partners in developing solutions, not merely recipients.',
  },
];

export const CHALLENGES = [
  {
    title: 'Community Safety Crisis',
    description:
      'Escalating crime, gang violence, bullying, vandalism, and extortion affect neighbourhoods, schools, small businesses, and health facilities—where clinic security often covers only the gates, leaving patients and staff at risk. Cable theft and infrastructure vandalism also disrupt electricity and traffic lights, delaying emergency services.',
  },
  {
    title: 'Climate & Disaster Vulnerability',
    description:
      'High population density, inadequate infrastructure, and settlement in high-risk areas leave informal communities disproportionately exposed to shack fires, flooding, environmental degradation, and severe weather events.',
  },
];

export const CORE_VALUES: string[] = [
  'Resilience',
  'Community Empowerment',
  'Sustainability',
  'Environmental Stewardship',
  'Respect',
  'Dedication to Safety',
  'Collaboration',
  'Service',
];

export const PROGRAMMES: ProgrammeItem[] = [
  {
    index: '01',
    title: 'Skills Training',
    description:
      'Comprehensive annual training in security grades, essential safety protocols, conflict resolution techniques, and emergency response strategies.',
    track: 'safety',
    entity: 'Ikhaka Le Africa',
  },
  {
    index: '02',
    title: 'Protective Personal Equipment (PPE)',
    description:
      'Supplying reflective vests for night visibility, flashlights, whistles, first aid kits, and food supplies so patrollers can operate safely and effectively.',
    track: 'safety',
    entity: 'Ikhaka Le Africa',
  },
  {
    index: '03',
    title: 'Community Security Alarms',
    description:
      'Installing community-linked safety alarm systems in vulnerable households so neighbours and patrollers can respond rapidly.',
    track: 'safety',
    entity: 'Ikhaka Le Africa',
  },
  {
    index: '04',
    title: 'Volunteer Stipends',
    description:
      "Raising funding to provide stipends that recognise volunteers' time and improve retention and continuity.",
    track: 'safety',
    entity: 'Ikhaka Le Africa',
  },
  {
    index: '05',
    title: 'Community Awareness & Holistic Inclusion',
    description:
      'Running awareness campaigns and collaborating with local NGOs and police to support vulnerable groups, including individuals recovering from addiction and ex-offenders.',
    track: 'safety',
    entity: 'Ikhaka Le Africa',
  },
  {
    index: '06',
    title: 'Disaster Preparedness & Management',
    description:
      'Community Disaster Risk Reduction (DRR) training in early-warning awareness, fire safety, and flood mitigation; Emergency Relief and Reconstruction during and after floods, shack fires, and severe weather; and Vulnerability and Capacity Assessments to map local risks.',
    track: 'climate',
    entity: 'Lahabitat Foundation NPC',
  },
  {
    index: '07',
    title: 'Climate Change & Environmental Restoration',
    description:
      'Tree Planting and Urban Forestry to reduce heat-island effects and soil erosion; Ecosystem and River Restoration for rivers, wetlands, and watercourses; and Community Waste Management through recycling, clean-ups, and sustainable collection.',
    track: 'climate',
    entity: 'Lahabitat Foundation NPC',
  },
  {
    index: '08',
    title: 'Community Environmental Education',
    description:
      'Mobilising residents and youth through practical workshops, tree planting, and recycling initiatives to become active environmental stewards.',
    track: 'climate',
    entity: 'Lahabitat Foundation NPC',
  },
];

export const IMPACT_OBJECTIVES: ImpactRow[] = [
  {
    objectiveArea: 'Crime Reduction',
    measurableGoal:
      'Achieve a 10% reduction in reported crime rates in targeted neighbourhoods over 2 years.',
    impactMeasurement:
      'Collaborate with local law enforcement to analyse pre- and post-implementation crime statistics.',
    category: 'Safety',
  },
  {
    objectiveArea: 'Patroller Training',
    measurableGoal:
      'Train community safety patrollers annually in safety protocols and conflict resolution.',
    impactMeasurement:
      'Track trained patrollers and evaluate effectiveness via community feedback and crime statistics.',
    category: 'Safety',
  },
  {
    objectiveArea: 'Essential PPE',
    measurableGoal:
      'Equip each safety patroller with reflective vests, flashlights, whistles, and first aid kits.',
    impactMeasurement:
      'Monitor equipment distribution and run follow-up surveys on patroller confidence and effectiveness.',
    category: 'Equipment',
  },
  {
    objectiveArea: 'Community Engagement',
    measurableGoal: 'Organise at least 4 community awareness campaigns each year.',
    impactMeasurement:
      'Measure resident participation rates and feedback across local safety initiatives.',
    category: 'Community',
  },
  {
    objectiveArea: 'NGO Partnerships',
    measurableGoal:
      'Establish partnerships with at least 5 local NGOs or community organisations within a year.',
    impactMeasurement:
      'Document collaborative projects and outcomes to evaluate community safety impact.',
    category: 'Community',
  },
];

export const PARTNER_REASONS: PartnerReason[] = [
  {
    index: '01',
    title: 'Community-Led Implementation',
    description:
      'Residents co-identify risks and implement solutions, building local ownership and long-term sustainability.',
  },
  {
    index: '02',
    title: 'Integrated Approach',
    description:
      'Connecting ecosystem restoration, waste management, greening, disaster preparedness, and safety.',
  },
  {
    index: '03',
    title: 'Practical, Visible Impact',
    description:
      'Tangible improvements from rehabilitated riverbanks and planted trees to equipped night patrollers.',
  },
  {
    index: '04',
    title: 'Donor-Friendly Tax Status',
    description:
      'Registered SARS Public Benefit Organisation (PBO) with approved Section 18A status for tax-deductible receipts.',
  },
];

export const ORGANISATION_DETAILS = {
  legalEntity: 'Lahabitat Foundation NPC (t/a Ikhaka Le Africa)',
  registrationNo: '2023/671937/08',
  npoNo: '311-619',
  taxStatus: 'Registered PBO (SARS) | Section 18A Approved',
  contactPerson: 'Zukile Madikane',
  phone: '+27 73 267 1681',
  phoneHref: 'tel:+27732671681',
  primaryEmail: 'info@ikhakaleafrica.org.za',
  secondaryEmail: 'zukile@ikhakaleafrica.org.za',
  website: 'www.ikhakaleafrica.org.za',
  facebookUrl: 'https://web.facebook.com/profile.php?id=61569868593120',
  physicalAddress:
    'Southern Place Complex, 317 Govan Mbeki Avenue, Gqeberha, 6001, Eastern Cape, South Africa',
  banking: {
    accountName: 'Lahabitat Foundation NPC (t/a Ikhaka Le Africa)',
    bank: 'Standard Bank',
    accountNumber: '10226320071',
    branchCode: '051001',
  },
};

export interface GalleryPhoto {
  id: string;
  figure: string;
  src: string;
  orientation: 'landscape' | 'portrait';
  title: string;
  caption: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'img-01',
    figure: 'Fig. 01',
    src: '/assets/aistudio/Image_01_fe04c5d4.jpeg',
    orientation: 'landscape',
    title: 'Pedestrian Right-of-Way Campaign',
    caption:
      'Volunteer safety patrollers lined along a main crossing with high-visibility pedestrian awareness placards.',
  },
  {
    id: 'img-02',
    figure: 'Fig. 02',
    src: '/assets/aistudio/Image_02_5e61fa68.jpeg',
    orientation: 'portrait',
    title: 'Halting Oncoming Traffic',
    caption:
      'A volunteer patroller in a reflective vest steps into the zebra crossing to halt oncoming vehicles safely.',
  },
  {
    id: 'img-03',
    figure: 'Fig. 03',
    src: '/assets/aistudio/Image_05_f4958ce1.jpeg',
    orientation: 'landscape',
    title: 'Community Crossing Cohort',
    caption:
      'Community safety volunteers gathered roadside before morning peak traffic with pedestrian protection signage.',
  },
  {
    id: 'img-04',
    figure: 'Fig. 04',
    src: '/assets/aistudio/Image_12_f1157e83.jpeg',
    orientation: 'landscape',
    title: 'Safe Morning Commutes',
    caption:
      'Residents and commuters guided across a marked pedestrian crossing alongside reflective-vested patrollers.',
  },
  {
    id: 'img-05',
    figure: 'Fig. 05',
    src: '/assets/aistudio/Image_06_c0276e58.jpeg',
    orientation: 'landscape',
    title: 'When Traffic Signals Are Out',
    caption:
      'Patrollers stepping in beneath an unlit intersection signal to maintain safe pedestrian flow.',
  },
  {
    id: 'img-06',
    figure: 'Fig. 06',
    src: '/assets/aistudio/Image_09_9549a153.jpeg',
    orientation: 'portrait',
    title: 'Escorting Young Learners',
    caption:
      'A volunteer patroller walking primary school learners safely across the street on their morning arrival.',
  },
  {
    id: 'img-07',
    figure: 'Fig. 07',
    src: '/assets/aistudio/Image_07_72d83d5e.jpeg',
    orientation: 'portrait',
    title: 'School Crossing Traffic Control',
    caption:
      'Volunteers signalling motorists to stop while uniformed high school learners prepare to cross.',
  },
  {
    id: 'img-08',
    figure: 'Fig. 08',
    src: '/assets/aistudio/Image_10_7efb78fa.jpeg',
    orientation: 'portrait',
    title: 'Active Roadside Visibility',
    caption:
      'A safety patroller raising a hand to slow approaching vehicles at a community school crossing.',
  },
  {
    id: 'img-09',
    figure: 'Fig. 09',
    src: '/assets/aistudio/Image_11_21970bbd.jpeg',
    orientation: 'portrait',
    title: 'Protecting High School Learners',
    caption:
      'High school learners crossing securely behind a volunteer patroller managing traffic at the zebra crossing.',
  },
  {
    id: 'img-10',
    figure: 'Fig. 10',
    src: '/assets/aistudio/Image_04_d85e8681.jpeg',
    orientation: 'landscape',
    title: 'Shared Neighbourhood Crossing',
    caption:
      'Community members and learners crossing together while patrollers hold right-of-way boards along both lanes.',
  },
  {
    id: 'img-11',
    figure: 'Fig. 11',
    src: '/assets/aistudio/Image_03_b45022c8.jpeg',
    orientation: 'portrait',
    title: 'Partnering With Local Schools',
    caption:
      'A community safety volunteer standing beside local school learners with a pedestrian awareness board.',
  },
  {
    id: 'img-12',
    figure: 'Fig. 12',
    src: '/assets/aistudio/Image_13_cc49b2ca.jpeg',
    orientation: 'landscape',
    title: 'Coordinated Patrol Presence',
    caption:
      'Reflective-vested volunteers stationed along busy roadside corridors to deter reckless driving.',
  },
  {
    id: 'img-13',
    figure: 'Fig. 13',
    src: '/assets/aistudio/Image_08_5ed63dcf.jpeg',
    orientation: 'portrait',
    title: 'Watching Over Primary Learners',
    caption:
      'A volunteer safety patroller guiding children with backpacks safely across the school zone.',
  },
];

