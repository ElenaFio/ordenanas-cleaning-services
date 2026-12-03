import { FaqItem, ServiceAreaCity, ServiceItem, TestimonialItem } from '../types';

export const IMAGES = {
  heroTeam: '/src/assets/images/hero_office_team_1796224296029.jpg',
  glovedCare: '/src/assets/images/gloved_disinfection_care_1796224295305.jpg',
  floorScrubber: '/src/assets/images/office_floor_scrubber_1796224297041.jpg',
  pressureWashing: '/src/assets/images/pressure_washing_exterior_1796224296247.jpg',
  medicalSanitizing: '/src/assets/images/hospital_medical_sanitizing_1796224296150.jpg',
  founderPortrait: '/src/assets/images/founder_ceo_portrait_1796224297184.jpg',
  houseCleaning: '/assets/aistudio/Man_and_woman_cleaning_house_4cbb9bba_2K_832cd2b0.jpg',
  windowCleaning: '/src/assets/images/window_cleaning_service_1796252245861.jpg',
  autoDetailing: '/src/assets/images/auto_detailing_service_1796252246548.jpg',
  businessMaintenance: '/src/assets/images/business_maintenance_repair_1796252247860.jpg',
  warehouseCleaning: '/assets/aistudio/Man_and_woman_cleaning_warehouse_add85d3b_2K_043c8627.jpg',
  medicalClinicCleaning: '/assets/aistudio/Workers_cleaning_medical_clinic_45bc08b1_2K_a9c03a04.jpg',
  apartmentLobbyCleaning: '/assets/aistudio/Workers_cleaning_apartment_lobby_174b0470_2K_8a45ad7c.jpg',
  governmentBuildingCleaning: '/assets/aistudio/Cleaners_working_in_public_building_1c73a7c7_2K_0aa54321.jpg',
  postConstructionCleaning: '/assets/aistudio/Cleaners_working_in_modern_space_bbdbad40_2K_80bfe067.jpg',
  autoDealershipCleaning: '/assets/aistudio/People_cleaning_automotive_showroom_6d1b40b7_2K_739497a2.jpg',
  commercialMaintenanceRepair: '/assets/aistudio/Workers_performing_maintenance_i__b2c4694c_2K_fd53c100.jpg',
  deepPostConstructionCleaning: '/assets/aistudio/Workers_cleaning_new_office_inte__69523afc_2K_94b19ed6.jpg',
  pressureWashingCrew: '/assets/aistudio/Workers_pressure_washing_buildin__8228530f_2K_6748caa8.jpg',
  carpetCurtainCleaning: '/assets/aistudio/Cleaners_working_in_office_lounge_3287b362_2K_bd2d1836.jpg',
  disinfectionClinic: '/assets/aistudio/Man_and_woman_disinfecting_clinic_f67a1485_2K_56bfe99f.jpg',
  windowCleaningCrew: '/assets/aistudio/People_cleaning_glass_windows_3ce57a16_2K__1__e136a515.jpg',
} as const;

export const HOME_FEATURES = [
  {
    id: 'protection',
    title: 'Protection + Disinfection',
    description:
      'Certified to eliminate harmful viruses and bacteria with advanced technology.',
    icon: 'ShieldCheck' as const,
  },
  {
    id: 'industry',
    title: 'Industry-Specific Solutions',
    description:
      'Tailored janitorial services for offices, schools, fitness centers, and more.',
    icon: 'Briefcase' as const,
  },
  {
    id: 'guarantee',
    title: 'Satisfaction Guarantee',
    description:
      "Free re-cleaning if standards aren't met within 24 hours.",
    icon: 'UserCheck' as const,
  },
];

export const TRUST_CREDENTIALS = [
  {
    id: 'issa',
    label: 'ISSA CIMS-GB Gold Certification.',
  },
  {
    id: 'epa',
    label: 'EPA-Approved Disinfection Protocols.',
  },
  {
    id: 'license',
    label: 'Janitorial License: #JL123456.',
  },
];

export const STANDARD_SERVICES: ServiceItem[] = [
  {
    id: 'office-buildings',
    title: 'Office Buildings',
    homeDescription:
      'We keep your office clean, professional, and welcoming—every day and in every detail.',
    description:
      'From daily maintenance to deep cleaning, we ensure your office space is hygienic, professional, and welcoming for employees and clients.',
    image: IMAGES.floorScrubber,
    imageAlt: 'Janitorial specialist polishing floors inside a modern corporate office lobby',
    imagePosition: 'object-center',
    iconName: 'Building2',
    category: 'standard',
    featuredOnHome: true,
  },
  {
    id: 'educational-facilities',
    title: 'Educational Facilities',
    homeDescription:
      'We ensure a clean, safe environment for students and staff.',
    description:
      'We provide thorough cleaning and disinfection services to create a safe learning environment for students and staff.',
    image: IMAGES.heroTeam,
    imageAlt: 'Commercial cleaning team vacuuming and sanitizing desks in an educational facility',
    imagePosition: 'object-left',
    iconName: 'GraduationCap',
    category: 'standard',
    featuredOnHome: true,
  },
  {
    id: 'fitness-centers',
    title: 'Fitness Centers',
    homeDescription:
      'We keep gym equipment and locker rooms clean and ready to use.',
    description:
      'Our specialized cleaning ensures gym equipment and locker rooms are sanitized and ready for use.',
    image: IMAGES.glovedCare,
    imageAlt: 'Cleaner in protective gloves sanitizing surfaces with microfiber cloth',
    imagePosition: 'object-center',
    iconName: 'Dumbbell',
    category: 'standard',
    featuredOnHome: true,
  },
  {
    id: 'restaurants',
    title: 'Restaurants',
    description:
      'From dining areas to kitchens, we maintain cleanliness and compliance with health regulations.',
    image: IMAGES.medicalSanitizing,
    imageAlt: 'Specialist disinfecting stainless steel surfaces and sinks to health standards',
    imagePosition: 'object-right',
    iconName: 'Utensils',
    category: 'standard',
  },
  {
    id: 'warehouses',
    title: 'Warehouses',
    description:
      'Large-scale cleaning services for warehouses, ensuring safety and efficiency.',
    image: IMAGES.warehouseCleaning,
    imageAlt: 'Ordenana cleaning crew operating floor scrubber and sanitizing surfaces inside an industrial warehouse',
    imagePosition: 'object-center',
    iconName: 'Warehouse',
    category: 'standard',
  },
  {
    id: 'medical-facilities',
    title: 'Medical Facilities',
    description:
      'Certified disinfection protocols to eliminate pathogens and ensure patient safety.',
    image: IMAGES.medicalClinicCleaning,
    imageAlt: 'Ordenana cleaning specialists sanitizing a medical clinic reception counter and waiting room chairs',
    imagePosition: 'object-center',
    iconName: 'Hospital',
    category: 'standard',
  },
  {
    id: 'apartment-buildings',
    title: 'Apartment Buildings',
    description:
      'Comprehensive cleaning for common areas, hallways, and amenities.',
    image: IMAGES.apartmentLobbyCleaning,
    imageAlt: 'Ordenana cleaning team vacuuming and wiping surfaces in a bright apartment building lobby',
    imagePosition: 'object-center',
    iconName: 'Building',
    category: 'standard',
  },
  {
    id: 'government-buildings',
    title: 'Government Buildings',
    description:
      'High-security cleaning services tailored for government facilities.',
    image: IMAGES.governmentBuildingCleaning,
    imageAlt: 'Ordenana cleaning team polishing floors and sanitizing counters inside a public government building',
    imagePosition: 'object-center',
    iconName: 'Landmark',
    category: 'standard',
  },
  {
    id: 'post-construction',
    title: 'Post-Construction Cleaning',
    description:
      'Removal of dust, debris, and residue after construction projects.',
    image: IMAGES.postConstructionCleaning,
    imageAlt: 'Ordenana cleaning crew vacuuming dust and wiping newly installed counters after construction',
    imagePosition: 'object-center',
    iconName: 'HardHat',
    category: 'standard',
  },
  {
    id: 'auto-dealerships',
    title: 'Auto Dealerships',
    description:
      'Showroom-ready cleaning for auto dealerships, including carpets, windows, and exteriors.',
    image: IMAGES.autoDealershipCleaning,
    imageAlt: 'Ordenana cleaning team vacuuming carpet and wiping glass partitions inside an automotive dealership showroom',
    imagePosition: 'object-center',
    iconName: 'Car',
    category: 'standard',
  },
];

export const SPECIALIZED_SERVICES: ServiceItem[] = [
  {
    id: 'deep-cleaning-post-construction',
    title: 'Deep Cleaning Post-Construction',
    homeDescription:
      'Our deep cleaning leaves properties spotless for staging or move-in.',
    description:
      'Our deep cleaning service ensures every corner of your property is spotless after construction, perfect for real estate staging or occupancy preparation.',
    image: IMAGES.deepPostConstructionCleaning,
    imageAlt: 'Ordenana crew vacuuming fine dust and wiping built-in counters inside a newly constructed office',
    imagePosition: 'object-center',
    iconName: 'Grid3x3',
    category: 'specialized',
    featuredOnHome: true,
  },
  {
    id: 'pressure-washing',
    title: 'Pressure Washing Services',
    homeDescription:
      'We deliver high-pressure washing for spotless glass, walls, and buildings.',
    description:
      'We use certified equipment to provide high-pressure washing for glass, walls, and entire buildings, ensuring a pristine appearance.',
    image: IMAGES.pressureWashingCrew,
    imageAlt: 'Ordenana crew pressure washing a commercial building facade and storefront sidewalk with surface cleaner',
    imagePosition: 'object-center',
    iconName: 'Droplets',
    category: 'specialized',
    featuredOnHome: true,
  },
  {
    id: 'carpet-curtain-window',
    title: 'Carpet & Curtain Cleaning',
    homeDescription:
      'Deep cleaning and sanitization for carpets and curtains, removing dust, stains, and allergens across commercial spaces.',
    description:
      'Deep cleaning and sanitization for carpets and curtains, removing dust, stains, and allergens across commercial spaces.',
    image: IMAGES.carpetCurtainCleaning,
    imageAlt: 'Ordenana cleaning crew steam cleaning curtains and deep extracting commercial lounge carpet',
    imagePosition: 'object-center',
    iconName: 'Sparkles',
    category: 'specialized',
    featuredOnHome: true,
  },
  {
    id: 'disinfection-services',
    title: 'Disinfection Services',
    description:
      'Electrostatic disinfection and UV-Care technology to eliminate pathogens in sensitive environments like hospitals and schools.',
    image: IMAGES.disinfectionClinic,
    imageAlt: 'Ordenana team performing electrostatic misting and UV disinfection in a clinical waiting room',
    imagePosition: 'object-center',
    iconName: 'ShieldPlus',
    category: 'specialized',
  },
  {
    id: 'specialized-requests',
    title: 'Specialized Cleaning Requests',
    description:
      'Customized cleaning solutions tailored to the unique needs of each industry, including industrial plants, restaurants, and administrative offices.',
    image: IMAGES.floorScrubber,
    imageAlt: 'Tailored commercial cleaning equipment and crew preparing custom site care',
    imagePosition: 'object-center',
    iconName: 'SlidersHorizontal',
    category: 'specialized',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'laura-m',
    quote:
      "Thanks to Ordenana's, our offices always look spotless. Their team is punctual, discreet, and extremely efficient. Clients notice it the moment they walk in.",
    author: 'Laura M.',
    role: 'Office Manager',
    company: 'Bayview Financial Partners, San Francisco',
    initials: 'LM',
    image: IMAGES.floorScrubber,
    imageAlt: 'Ordenana cleaning supervisor inspecting spotless corporate lobby',
  },
  {
    id: 'carlos-r',
    quote:
      "We rely on Ordenana's Cleaning Services for EPA-approved disinfection across three medical clinics. Their 24-hour satisfaction guarantee and consistency are unmatched.",
    author: 'Dr. Carlos R.',
    role: 'Clinic Operations Director',
    company: 'Pacific Coast Medical Group, Los Angeles',
    initials: 'CR',
    image: IMAGES.medicalSanitizing,
    imageAlt: 'Certified disinfection specialist maintaining clinical hygiene standards',
  },
  {
    id: 'hannah-k',
    quote:
      "From post-construction deep cleans to weekly pressure washing and window care, their crew handles every walkthrough on schedule with zero disruption to our tenants.",
    author: 'Hannah K.',
    role: 'Property Manager',
    company: 'Sierra Commercial Properties, Sacramento',
    initials: 'HK',
    image: IMAGES.heroTeam,
    imageAlt: 'Commercial janitorial team preparing modern office suites for tenant occupancy',
  },
];

export const SERVICE_AREA_CITIES: ServiceAreaCity[] = [
  {
    id: 'san-francisco',
    name: 'San Francisco',
    region: 'Bay Area & Peninsula',
    hubAddress: 'Financial District & SOMA, San Francisco',
    responseTime: 'Same-day walkthroughs',
    coverageNote: 'Financial District, SOMA, Oakland, and Silicon Valley offices.',
    image: IMAGES.heroTeam,
    imageAlt: 'Commercial cleaning team maintaining a bright modern San Francisco office workspace',
    x: 112,
    y: 162,
    labelOffset: { dx: 12, dy: -6 },
  },
  {
    id: 'sacramento',
    name: 'Sacramento',
    region: 'Central Valley & Capital Region',
    hubAddress: 'Capitol Mall & Midtown District, Sacramento',
    responseTime: '24h response',
    coverageNote: 'Downtown Sacramento, Roseville, Elk Grove, and government facilities.',
    image: IMAGES.businessMaintenance,
    imageAlt: 'Technician maintaining clean lighting and modern workspace interiors in Sacramento',
    x: 174,
    y: 118,
    labelOffset: { dx: 12, dy: 4 },
  },
  {
    id: 'san-jose',
    name: 'San José',
    region: 'South Bay & Tech Corridor',
    hubAddress: 'North First Street Corridor, San José',
    responseTime: 'Same-day quotes',
    coverageNote: 'Santa Clara, Palo Alto, Cupertino campuses, and distribution centers.',
    image: IMAGES.floorScrubber,
    imageAlt: 'Floor care specialist polishing a sleek corporate lobby in San José',
    x: 132,
    y: 196,
    labelOffset: { dx: 12, dy: 5 },
  },
  {
    id: 'los-angeles',
    name: 'Los Angeles',
    region: 'Greater Los Angeles Basin',
    hubAddress: 'Downtown LA & Westside, Los Angeles',
    responseTime: 'Same-day walkthroughs',
    coverageNote: 'Downtown LA, Santa Monica, Pasadena, and Burbank commercial towers.',
    image: IMAGES.windowCleaning,
    imageAlt: 'Commercial window specialist cleaning floor-to-ceiling Los Angeles office glass',
    x: 248,
    y: 318,
    labelOffset: { dx: -82, dy: 6 },
  },
  {
    id: 'san-bernardino',
    name: 'San Bernardino',
    region: 'Inland Empire',
    hubAddress: 'Inland Empire Corridor, San Bernardino',
    responseTime: '24h response',
    coverageNote: 'Riverside, Ontario distribution warehouses, and industrial campuses.',
    image: IMAGES.pressureWashing,
    imageAlt: 'Exterior pressure washing crew servicing an Inland Empire commercial complex',
    x: 294,
    y: 314,
    labelOffset: { dx: 10, dy: -8 },
  },
  {
    id: 'san-diego',
    name: 'San Diego',
    region: 'Southern Coast',
    hubAddress: 'La Jolla & Sorrento Valley, San Diego',
    responseTime: 'Next-day walkthroughs',
    coverageNote: 'La Jolla medical centers, Sorrento Valley, and hospitality spaces.',
    image: IMAGES.medicalSanitizing,
    imageAlt: 'Certified disinfection specialist sanitizing a modern San Diego healthcare suite',
    x: 288,
    y: 368,
    labelOffset: { dx: -74, dy: 5 },
  },
];

export const FEATURED_SERVICE_AREA_NAMES = [
  'San Francisco',
  'Los Angeles',
  'Sacramento',
  'San Bernardino',
] as const;

export const CONTACT_INFO = {
  phoneDisplay: '(951) 403-4384',
  phoneHref: 'tel:+19514034384',
  emailDisplay: 'customer@ordenanascleaning.us',
  emailHref: 'mailto:customer@ordenanascleaning.us',
  facebookUrl: 'https://www.facebook.com/ordenanas.cleaning.services',
  instagramUrl: 'https://www.instagram.com/ordenanascleaning.services',
  licenseNumber: '#JL123456',
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-guarantee',
    topic: 'Quality Assurance',
    question: 'How does your 24-hour satisfaction guarantee work?',
    answer:
      'If any area of your facility falls short of our inspection checklist, notify your dedicated account supervisor and our crew will return within 24 hours to re-clean the space at no additional charge.',
  },
  {
    id: 'faq-certifications',
    topic: 'Certifications & Safety',
    question: 'Are your disinfection protocols EPA-approved and CIMS-GB certified?',
    answer:
      'Yes. Ordenana’s Cleaning Services holds ISSA CIMS-GB Gold Certification and strictly uses EPA List N hospital-grade disinfectants, color-coded microfiber cloths, and HEPA filtration systems.',
  },
  {
    id: 'faq-after-hours',
    topic: 'Scheduling & Security',
    question: 'Can your teams clean after business hours or on weekends?',
    answer:
      'We operate 7 days a week with flexible day-porter, evening, and weekend schedules. Every specialist is background-checked, uniformed, and trained in alarm, keycard, and restricted-area protocols.',
  },
  {
    id: 'faq-supplies',
    topic: 'Equipment & Supplies',
    question: 'Do we need to provide cleaning chemicals or equipment?',
    answer:
      'No. We bring commercial-grade vacuums, floor scrubbers, electrostatic sprayers, and Green Seal certified cleaning solutions. We can also manage restroom and breakroom consumable restocking upon request.',
  },
  {
    id: 'faq-regions',
    topic: 'California Coverage',
    question: 'Which California regions do you currently serve?',
    answer:
      'Our local crews serve San Francisco, San José, Sacramento, Los Angeles, San Bernardino, and San Diego—offering same-day walkthroughs and quick scheduling across California.',
  },
  {
    id: 'faq-quote',
    topic: 'Proposals & Contracts',
    question: 'How quickly can we receive a custom janitorial quote?',
    answer:
      'After submitting our contact form or calling (951) 403-4384, we schedule an on-site or virtual walkthrough within one business day and deliver a transparent, room-by-room cleaning proposal.',
  },
];

