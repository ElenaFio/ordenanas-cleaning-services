import {
  FaqItem,
  InfoModalTopic,
  Language,
  ServiceAreaCity,
  ServiceItem,
  TestimonialItem,
} from '../types';
import { IMAGES } from '../data/siteData';

export interface HomeFeatureItem {
  id: string;
  title: string;
  description: string;
  icon: 'ShieldCheck' | 'Briefcase' | 'UserCheck' | 'Award';
}

export interface ModalTopicCopy {
  title: string;
  subtitle: string;
  bullets: string[];
  actionLabel?: string;
}

export interface TranslationBundle {
  nav: {
    home: string;
    about: string;
    services: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    metric1Label: string;
    metric2Label: string;
    metric3Label: string;
    overlayTitle: string;
    overlayDesc: string;
  };
  homeFeatures: HomeFeatureItem[];
  trust: {
    eyebrow: string;
    titleBefore: string;
    titleHighlight: string;
    intro: string;
    aboutCta: string;
    phoneLabel: string;
    imageAlt: string;
    secondaryImageAlt: string;
    featuredCardTitle: string;
    featuredCardDesc: string;
    calloutTitle: string;
    calloutCta: string;
    checklist: { id: string; text: string }[];
  };
  homeShowcase: {
    eyebrow: string;
    title: string;
    subtitle: string;
    seeMore: string;
    seeDetails: string;
    specializedEyebrow: string;
    specializedTitle: string;
    specializedSubtitle: string;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    prevLabel: string;
    nextLabel: string;
    items: TestimonialItem[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    prompt: string;
    cta: string;
    items: FaqItem[];
  };
  ctaBanner: {
    eyebrow: string;
    title: string;
    subtitle: string;
    button: string;
    imageAlt: string;
  };
  about: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroCta: string;
    historyEyebrow: string;
    historyTitle: string;
    historyBody: string;
    missionTitle: string;
    missionBody: string;
    visionTitle: string;
    visionBody: string;
    founderEyebrow: string;
    founderTitle: string;
    founderSubtitle: string;
    founderQuote: string;
    founderBio: string;
    founderRole: string;
    founderExperienceLabel: string;
    founderExperienceValue: string;
    founderRegionLabel: string;
    founderRegionValue: string;
  };
  servicesPage: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroCta: string;
    tabAll: string;
    tabCommercial: string;
    tabSpecialized: string;
    searchPlaceholder: string;
    searchAria: string;
    clearSearchAria: string;
    showingPrefix: string;
    serviceSingular: string;
    servicePlural: string;
    matchingPrefix: string;
    resetFilters: string;
    emptyTitle: string;
    emptyBody: string;
    emptyShowAll: string;
    emptyCustomScope: string;
    standardHeading: string;
    commercialEyebrow: string;
    commercialSubtitle: string;
    commercialTag: string;
    specializedHeading: string;
    specializedEyebrow: string;
    specializedSubtitle: string;
    specializedTag: string;
    customBannerTag: string;
    cardCta: string;
  };
  standardServices: ServiceItem[];
  specializedServices: ServiceItem[];
  contact: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroCta: string;
    formEyebrow: string;
    formTitle: string;
    formSubtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    firstNameLabel: string;
    firstNamePlaceholder: string;
    lastNameLabel: string;
    lastNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    serviceLabel: string;
    serviceDropdownLabel: string;
    servicePlaceholder: string;
    commercialGroup: string;
    specializedGroup: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendButton: string;
    sendMessageButton: string;
    responseNote: string;
    detailsTitle: string;
    detailsSubtitle: string;
    callEyebrow: string;
    emailEyebrow: string;
    followUsEyebrow: string;
    facebookAria: string;
    instagramAria: string;
    phoneCardTitle: string;
    phoneSublabel: string;
    emailCardTitle: string;
    emailSublabel: string;
    serviceAreasEyebrow: string;
    serviceAreasTitle: string;
    serviceAreasSubtitle: string;
    serviceAreasLine1: string;
    serviceAreasLine2: string;
    prevCityLabel: string;
    nextCityLabel: string;
    errors: {
      fullName: string;
      firstName: string;
      lastName: string;
      emailRequired: string;
      emailInvalid: string;
      phoneRequired: string;
      phoneMin: string;
      service: string;
    };
  };
  serviceAreas: ServiceAreaCity[];
  thankYou: {
    title: string;
    messageWithService: (service: string, firstName: string) => string;
    messageDefault: string;
    backHome: string;
  };
  footer: {
    summary: string;
    followUs: string;
    socialToast: (network: string) => string;
    navigationTitle: string;
    requestQuote: string;
    strategicAlliance: string;
    techPartners: string;
    anago: string;
    serviceAreas: string;
    legalCompliance: string;
    certifications: string;
    sustainability: string;
    privacy: string;
    license: string;
    copyright: string;
    wordmarkTagline: string;
  };
  modals: Record<Exclude<InfoModalTopic, null>, ModalTopicCopy> & {
    requestQuote: string;
    closeModal: string;
    brochureFilename: string;
    brochureFileContent: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      services: 'Services',
      contact: 'Contact Us',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Select language',
    },
    hero: {
      badge: "ORDENANA'S • JANITORIAL EXCELLENCE",
      title: 'Over 30 Years of Excellence in Janitorial Services',
      subtitle: 'Smart Cleaning – Your Partner in Hygiene and Safety',
      ctaPrimary: 'Get a Free Quote',
      ctaSecondary: 'Download Our Brochure',
      metric1Label: 'Years of experience',
      metric2Label: 'Client satisfaction',
      metric3Label: 'Commercial support',
      overlayTitle: 'Commercial & Specialized Cleaning',
      overlayDesc:
        'EPA-approved protocols and eco-safe standards tailored to your facility.',
    },
    homeFeatures: [
      {
        id: 'protection',
        title: 'Protection + Disinfection',
        description:
          'Certified to eliminate harmful viruses and bacteria with advanced technology.',
        icon: 'ShieldCheck',
      },
      {
        id: 'industry',
        title: 'Industry-Specific Solutions',
        description:
          'Tailored janitorial services for offices, schools, fitness centers, and more.',
        icon: 'Briefcase',
      },
      {
        id: 'guarantee',
        title: 'Satisfaction Guarantee',
        description:
          "Free re-cleaning if standards aren't met within 24 hours.",
        icon: 'UserCheck',
      },
    ],
    trust: {
      eyebrow: 'Why Choose Us',
      titleBefore: 'You Can Trust Our Expert Team ',
      titleHighlight: '& Get Great Services',
      intro:
        'With decades of commercial experience and audited safety protocols, we deliver more than spotless spaces — we deliver dependable peace of mind.',
      aboutCta: 'About Us',
      phoneLabel: 'Commercial Support',
      imageAlt:
        'Ordenana commercial cleaning specialist in protective gloves sanitizing office surfaces',
      secondaryImageAlt:
        'Disinfection specialist sanitizing high-touch commercial surfaces',
      featuredCardTitle: 'Certified Commercial Specialists',
      featuredCardDesc:
        'EPA-listed disinfectants and ISSA CIMS-GB Gold protocols on every site.',
      calloutTitle: 'Need a Tailored Cleaning Plan?',
      calloutCta: 'Request a Quote',
      checklist: [
        {
          id: 'issa-epa',
          text: 'ISSA CIMS-GB Gold certification & EPA-approved disinfection protocols.',
        },
        {
          id: 'trained-equipment',
          text: 'Trained personnel, modern commercial equipment & consistent execution.',
        },
        {
          id: 'tailored-guarantee',
          text: 'Tailored cleaning plans backed by our satisfaction guarantee.',
        },
      ],
    },
    homeShowcase: {
      eyebrow: 'Top Services',
      title: 'Our Company Provide The Best Cleaning Service',
      subtitle:
        'Reliable daily janitorial care and certified disinfection tailored to modern commercial workspaces.',
      seeMore: 'See More',
      seeDetails: 'REQUEST A QUOTE',
      specializedEyebrow: 'Specialized Solutions',
      specializedTitle: 'Specialized Services',
      specializedSubtitle:
        'Targeted deep-cleaning, restoration, and property care solutions engineered for demanding commercial and residential environments.',
    },
    testimonials: {
      eyebrow: 'Testimonials',
      title: 'What Our Customers Say',
      subtitle:
        'Trusted by facility managers, medical clinics, and commercial property leaders across California.',
      prevLabel: 'Previous testimonial',
      nextLabel: 'Next testimonial',
      items: [
        {
          id: 'laura-m',
          quote:
            "Thanks to Ordenana's, our San Francisco offices always look spotless. Their crew is punctual, discreet, and thorough—our clients notice it the moment they walk in.",
          author: 'Laura Mendoza',
          role: 'Office Manager',
          company: 'Bayview Financial, SF',
          initials: 'LM',
          image: IMAGES.floorScrubber,
          imageAlt: 'Ordenana cleaning supervisor inspecting spotless corporate lobby',
        },
        {
          id: 'carlos-r',
          quote:
            "We rely on Ordenana's for EPA-approved disinfection across three medical clinics. Their 24-hour satisfaction guarantee and inspection consistency are unmatched.",
          author: 'Dr. Carlos Rivera',
          role: 'Clinic Operations',
          company: 'Pacific Coast Medical, LA',
          initials: 'CR',
          image: IMAGES.medicalSanitizing,
          imageAlt: 'Certified disinfection specialist maintaining clinical hygiene standards',
        },
        {
          id: 'hannah-k',
          quote:
            'From post-construction deep cleans to weekly pressure washing and window care, their crew hits every walkthrough deadline with zero tenant disruption.',
          author: 'Hannah Kim',
          role: 'Property Manager',
          company: 'Sierra Properties, Sacramento',
          initials: 'HK',
          image: IMAGES.heroTeam,
          imageAlt: 'Commercial janitorial team preparing modern office suites for tenant occupancy',
        },
        {
          id: 'david-m',
          quote:
            'Maintaining our 80,000 sq ft warehouse and administrative offices used to be a headache. Ordenana’s delivers reliable night crews and spotless floors.',
          author: 'David Morales',
          role: 'Facilities Director',
          company: 'Harborview Logistics, San José',
          initials: 'DM',
          image: IMAGES.floorScrubber,
          imageAlt: 'Industrial floor maintenance in a commercial logistics warehouse',
        },
        {
          id: 'rachel-v',
          quote:
            'Our members expect immaculate locker rooms and sanitized equipment daily. Ordenana’s team keeps every studio and glass surface fresh before 5 a.m. opening.',
          author: 'Rachel Vance',
          role: 'General Manager',
          company: 'Coastline Athletic, San Diego',
          initials: 'RV',
          image: IMAGES.glovedCare,
          imageAlt: 'Sanitization specialist wiping high-touch gym surfaces',
        },
        {
          id: 'marcus-s',
          quote:
            'Showroom presentation sells vehicles. Their floor buffing, streak-free storefront glass care, and rapid maintenance support keep our dealership looking sharp.',
          author: 'Marcus Sterling',
          role: 'Showroom Director',
          company: 'Pacific Auto, San Bernardino',
          initials: 'MS',
          image: IMAGES.windowCleaning,
          imageAlt: 'Streak-free commercial glass maintenance in an automotive showroom',
        },
      ],
    },
    faq: {
      eyebrow: 'Common Questions',
      title: 'Frequently Asked Questions',
      subtitle:
        'Clear answers on our certified disinfection standards, scheduling, and commercial service guarantees across California.',
      prompt: 'Need a customized cleaning scope for a multi-site facility?',
      cta: 'Speak with our commercial team',
      items: [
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
      ],
    },
    ctaBanner: {
      eyebrow: "ORDENANA'S • COMMERCIAL CLEANING",
      title: 'Ready for a Cleaner, Safer Space?',
      subtitle:
        'Schedule a walkthrough with our certified California team and receive a tailored commercial cleaning proposal.',
      button: 'Get a Free Quote',
      imageAlt: "Ordenana's Cleaning Services commercial cleaning team in a modern corporate facility",
    },
    about: {
      heroEyebrow: 'ABOUT US',
      heroTitle: 'Delivering excellence, one clean at a time',
      heroSubtitle: 'Tailored Cleaning Expertise Built on Decades of Experience',
      heroCta: 'Get a Free Quote',
      historyEyebrow: 'Our Story',
      historyTitle: 'Company History',
      historyBody:
        "Founded over 30 years ago, ORDENANA'S CLEANING SERVICES has grown into a trusted name in janitorial services. Our mission is to provide fast, reliable, and professional cleaning services that exceed customer expectations.",
      missionTitle: 'Mission',
      missionBody:
        'To deliver top-tier janitorial services that enhance the beauty and value of your property.',
      visionTitle: 'Vision',
      visionBody:
        'To become the leading provider of commercial cleaning services in California, recognized for innovation and excellence.',
      founderEyebrow: 'FOUNDER PROFILE',
      founderTitle: 'Founder Profile',
      founderSubtitle:
        'Over three decades of hands-on leadership setting the standard for commercial care across California.',
      founderQuote:
        '“Our mission is to deliver cleanliness that goes beyond expectations, ensuring every space reflects professionalism and care.”',
      founderBio:
        "With over 30 years of experience in the cleaning industry, Francisco has built Ordenana's Cleaning Services into a trusted name for janitorial excellence. His leadership and commitment to quality have positioned the company as a reliable partner for businesses across California.",
      founderRole: 'CEO & Owner',
      founderExperienceLabel: 'Experience',
      founderExperienceValue: '30+ years',
      founderRegionLabel: 'Region',
      founderRegionValue: 'California, USA',
    },
    servicesPage: {
      heroEyebrow: 'SERVICES',
      heroTitle: 'A comprehensive range of services',
      heroSubtitle:
        'With 30+ years of experience, we deliver certified cleaning tailored to your industry.',
      heroCta: 'Get a Free Quote',
      tabAll: 'All Offerings',
      tabCommercial: 'Commercial Facilities',
      tabSpecialized: 'Specialized Services',
      searchPlaceholder: 'Search services (e.g. medical, gym)...',
      searchAria: 'Search cleaning services',
      clearSearchAria: 'Clear search query',
      showingPrefix: 'Showing',
      serviceSingular: 'service',
      servicePlural: 'services',
      matchingPrefix: 'matching',
      resetFilters: 'Reset filters',
      emptyTitle: 'No matching services found',
      emptyBody:
        'Try another keyword or ask our team directly about custom commercial cleaning scopes.',
      emptyShowAll: 'Show All Services',
      emptyCustomScope: 'Request Custom Scope',
      standardHeading: 'Commercial Facilities',
      commercialEyebrow: 'Core Industries',
      commercialSubtitle:
        'Scheduled daily and weekly janitorial programs built for offices, schools, clinics, retail, and industrial sites.',
      commercialTag: 'Commercial Facility',
      specializedHeading: 'Specialized Services',
      specializedEyebrow: 'Tailored Solutions',
      specializedSubtitle:
        'On-demand restoration, exterior care, glass cleaning, residential deep cleans, and facility maintenance.',
      specializedTag: 'Specialized Service',
      customBannerTag: 'Custom Commercial Scope',
      cardCta: 'Request a Quote',
    },
    standardServices: [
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
        division: 'commercial',
      },
      {
        id: 'business-maintenance-repair',
        title: 'Business Maintenance & Repair',
        description:
          'Preventive facility upkeep, minor carpentry, drywall touch-ups, lighting, and commercial hardware repairs to keep your workplace operating smoothly.',
        image: IMAGES.commercialMaintenanceRepair,
        imageAlt: 'Ordenana maintenance technicians repairing glass office door hardware and inspecting fixtures in a commercial hallway',
        imagePosition: 'object-center',
        iconName: 'Wrench',
        category: 'standard',
        division: 'maintenance',
      },
    ],
    specializedServices: [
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
        division: 'specialized',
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
        division: 'specialized',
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
        division: 'specialized',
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
        division: 'specialized',
      },
      {
        id: 'house-cleaning',
        title: 'House Cleaning',
        description:
          'Thorough residential and executive home cleaning—covering kitchens, bathrooms, living spaces, and eco-safe surface detailing on recurring or one-time schedules.',
        image: IMAGES.houseCleaning,
        imageAlt: 'Ordenana residential cleaning crew wiping kitchen counters and dusting inside a bright modern home',
        imagePosition: 'object-center',
        iconName: 'Home',
        category: 'specialized',
        division: 'residential',
      },
      {
        id: 'window-cleaning',
        title: 'Window Cleaning',
        description:
          'Streak-free interior and exterior glass, storefront, skylight, and multi-level window cleaning using purified water systems.',
        image: IMAGES.windowCleaningCrew,
        imageAlt: 'Ordenana crew washing tall commercial storefront windows with a water-fed extension pole and detailing glass entrance doors',
        imagePosition: 'object-center',
        iconName: 'Grid2x2',
        category: 'specialized',
        division: 'specialized',
      },
      {
        id: 'auto-detailing',
        title: 'Auto Detailing',
        description:
          'Full interior shampooing, leather conditioning, exterior hand wash, paint polishing, and ceramic protection for company fleets and private vehicles.',
        image: IMAGES.autoDetailing,
        imageAlt: 'Auto detailing specialist polishing a navy sedan inside a brightly lit detailing bay',
        imagePosition: 'object-center',
        iconName: 'CarFront',
        category: 'specialized',
        division: 'automotive',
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
        division: 'specialized',
      },
    ],
    contact: {
      heroEyebrow: 'CONTACT US',
      heroTitle: 'Connect with us',
      heroSubtitle:
        "We're here to help! Reach out to the Ordenana's Cleaning team, and we'll get back to you as soon as possible.",
      heroCta: 'Explore Our Services',
      formEyebrow: 'REQUEST A QUOTE',
      formTitle: 'Schedule Your Commercial Walkthrough',
      formSubtitle:
        "Tell us about your facility and cleaning needs; we'll get back to you within one business day.",
      fullNameLabel: 'Name',
      fullNamePlaceholder: 'Enter your full name',
      firstNameLabel: 'First Name',
      firstNamePlaceholder: 'Enter your first name',
      lastNameLabel: 'Last Name',
      lastNamePlaceholder: 'Enter your last name',
      emailLabel: 'Email',
      emailPlaceholder: 'Enter your email',
      phoneLabel: 'Phone',
      phonePlaceholder: 'Enter your phone number',
      serviceLabel: 'Services / Specialized service',
      serviceDropdownLabel: 'Services',
      servicePlaceholder: 'Select a cleaning service',
      commercialGroup: 'Commercial Services',
      specializedGroup: 'Specialized Services',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell us about your square footage, schedule, or specific cleaning needs...',
      sendButton: 'Send',
      sendMessageButton: 'Send Message',
      responseNote: 'Response within 1 business day · Free site walkthrough',
      detailsTitle: 'More Contact Details',
      detailsSubtitle:
        'Prefer to reach out directly? Give us a call or send us an email.',
      callEyebrow: 'GIVE US A CALL',
      emailEyebrow: 'SEND US AN EMAIL',
      followUsEyebrow: 'FOLLOW US',
      facebookAria: "Follow Ordenana's Cleaning Services on Facebook",
      instagramAria: "Follow Ordenana's Cleaning Services on Instagram",
      phoneCardTitle: 'Phone',
      phoneSublabel: 'Direct Commercial Line',
      emailCardTitle: 'Email',
      emailSublabel: 'Quotes & Site Walkthroughs',
      serviceAreasEyebrow: 'CALIFORNIA COVERAGE',
      serviceAreasTitle: 'Service Areas',
      serviceAreasSubtitle:
        'Explore the California cities where we provide commercial and specialized cleaning services.',
      serviceAreasLine1: 'Service',
      serviceAreasLine2: 'Areas',
      prevCityLabel: 'Previous California city',
      nextCityLabel: 'Next California city',
      errors: {
        fullName: 'Please enter your full name.',
        firstName: 'Please enter your first name.',
        lastName: 'Please enter your last name.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        phoneRequired: 'Please enter your phone number.',
        phoneMin: 'Please enter at least 7 digits for your phone.',
        service: 'Please select a service.',
      },
    },
    serviceAreas: [
      {
        id: 'san-francisco',
        name: 'San Francisco',
        region: 'Bay Area & Peninsula',
        hubAddress: 'Financial District & SOMA, San Francisco',
        responseTime: 'Same-day walkthroughs',
        coverageNote:
          'Financial District, SOMA, Oakland, and Silicon Valley commercial towers.',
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
        coverageNote:
          'Downtown Sacramento, Roseville, Elk Grove, and public-sector campuses.',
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
        coverageNote:
          'Santa Clara, Palo Alto, Cupertino corporate campuses, and distribution centers.',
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
        coverageNote:
          'Downtown LA, Santa Monica, Pasadena, and Burbank commercial towers.',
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
        coverageNote:
          'Riverside, Ontario distribution warehouses, and local industrial parks.',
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
        coverageNote:
          'La Jolla medical clinics, Sorrento Valley labs, and coastal hospitality.',
        image: IMAGES.medicalSanitizing,
        imageAlt: 'Certified disinfection specialist sanitizing a modern San Diego healthcare suite',
        x: 288,
        y: 368,
        labelOffset: { dx: -74, dy: 5 },
      },
    ],
    thankYou: {
      title: 'Thank you for contacting us!',
      messageWithService: (service, firstName) =>
        `We have received your request for ${service}, ${firstName}, and will get in touch with you soon.`,
      messageDefault:
        'We have received your information and will get in touch with you soon.',
      backHome: 'Back Home',
    },
    footer: {
      summary:
        'Over 30 years delivering certified commercial and specialized cleaning services across California.',
      followUs: 'Follow Us',
      socialToast: (network) => `Opening Ordenana's ${network} profile preview`,
      navigationTitle: 'Navigation',
      requestQuote: 'Request a Quote',
      strategicAlliance: 'Strategic Alliance',
      techPartners: 'Cleaning Tech Partners',
      anago: 'Partnered with Anago',
      serviceAreas: 'Service Areas',
      legalCompliance: 'Legal & Compliance',
      certifications: 'Certifications',
      sustainability: 'Sustainability Reports',
      privacy: 'Privacy Policy',
      license: 'License: #JL123456',
      copyright:
        "Copyright © 2025 Ordenana's Cleaning Services. All rights reserved.",
      wordmarkTagline: 'Commercial Cleaning Excellence',
    },
    modals: {
      brochure: {
        title: "Ordenana's Cleaning Services Brochure",
        subtitle:
          'Over 30 years of certified commercial janitorial excellence across California.',
        bullets: [
          'Full-spectrum care for Office Buildings, Educational Campuses, Medical Clinics, Fitness Centers, Warehouses, and Restaurants.',
          'ISSA CIMS-GB Gold Certified procedures and EPA-approved electrostatic & UV-Care disinfection.',
          '24-Hour Satisfaction Guarantee with complimentary re-cleaning if quality benchmarks are missed.',
          'Serving San Francisco, Sacramento, San José, Los Angeles, San Bernardino, and San Diego.',
        ],
        actionLabel: 'Download Brochure (.txt)',
      },
      'tech-partners': {
        title: 'Cleaning Tech Partners',
        subtitle:
          'Modern equipment and digital quality inspection tools for measurable hygiene.',
        bullets: [
          'HEPA multi-stage filtration vacuums and low-moisture automated floor scrubbers.',
          'Electrostatic sprayers and UV-C surface sanitization systems for high-traffic facilities.',
          'Digital inspection checklists verifying task completion after every shift.',
        ],
      },
      anago: {
        title: 'Partnered with Anago',
        subtitle:
          'Strategic commercial cleaning alliance extending enterprise coverage across California.',
        bullets: [
          'Unified quality assurance standards for multi-site corporate and retail portfolios.',
          'Quick response and backup staffing coverage for uninterrupted service.',
          'Shared green-cleaning procurement and safety compliance training.',
        ],
      },
      certifications: {
        title: 'Certifications & Standards',
        subtitle:
          'Verified industry credentials supporting healthcare, education, and corporate clients.',
        bullets: [
          'ISSA CIMS-GB (Cleaning Industry Management Standard – Green Building) Gold Certification.',
          'EPA List N approved hospital-grade disinfection protocols.',
          'OSHA hazard communication and bloodborne pathogen safety trained crews.',
        ],
      },
      sustainability: {
        title: 'Sustainability Reports',
        subtitle:
          'Committed to low-VOC, biodegradable solutions and water-efficient workflows.',
        bullets: [
          '100% Green Seal and EPA Safer Choice daily surface cleaning chemistry.',
          'Microfiber color-coded cloth systems reducing disposable paper waste by over 60%.',
          'Low-flow pressure washing recovery practices compliant with California municipal standards.',
        ],
      },
      privacy: {
        title: 'Privacy Policy',
        subtitle:
          'How Ordenana’s Cleaning Services protects client and inquiry information.',
        bullets: [
          'Contact form submissions are used strictly to schedule site walkthroughs and prepare service proposals.',
          'Client security protocols, keycard access records, and facility blueprints remain strictly confidential.',
          'We never sell or distribute business or personal contact details to third parties.',
        ],
      },
      license: {
        title: 'California Janitorial License #JL123456',
        subtitle:
          'Licensed, bonded, and insured commercial janitorial contractor.',
        bullets: [
          'Active California Property Service Workers Protection Act registration (#JL123456).',
          'Comprehensive general liability and workers’ compensation coverage.',
          'Background-checked, uniformed W-2 cleaning specialists assigned to every account.',
        ],
      },
      requestQuote: 'Request a Free Quote',
      closeModal: 'Close modal',
      brochureFilename: 'Ordenanas-Cleaning-Services-Brochure-EN.txt',
      brochureFileContent: [
        "ORDENANA'S CLEANING SERVICES - COMMERCIAL CAPABILITIES BROCHURE",
        '================================================================',
        '',
        'Over 30 Years of Excellence in Janitorial Services across California',
        'License: #JL123456 | ISSA CIMS-GB Gold Certified | EPA-Approved Disinfection',
        '',
        'CORE COMMERCIAL SERVICES:',
        '- Office Buildings & Corporate Campuses',
        '- Educational Facilities & Schools',
        '- Fitness Centers & Locker Rooms',
        '- Restaurants & Food Service Compliance',
        '- Warehouses & Industrial Plants',
        '- Medical Facilities & Clinics',
        '- Apartment Buildings & Government Facilities',
        '- Post-Construction & Auto Dealerships',
        '',
        'SPECIALIZED SERVICES:',
        '- Deep Cleaning Post-Construction',
        '- High-Pressure Exterior Washing',
        '- Carpet & Curtain Cleaning',
        '- Window Cleaning',
        '- Electrostatic & UV-Care Disinfection',
        '',
        'SERVICE AREAS:',
        'San Francisco | Sacramento | San Jose | Los Angeles | San Bernardino | San Diego',
        '',
        'CONTACT US:',
        'Phone: (951) 403-4384',
        'Email: customer@ordenanascleaning.us',
      ].join('\n'),
    },
  },

  es: {
    nav: {
      home: 'Inicio',
      about: 'Nosotros',
      services: 'Servicios',
      contact: 'Contáctanos',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
      languageLabel: 'Seleccionar idioma',
    },
    hero: {
      badge: "ORDENANA'S • EXCELENCIA EN LIMPIEZA COMERCIAL",
      title: 'Más de 30 Años de Excelencia en Servicios de Limpieza',
      subtitle: 'Limpieza Inteligente – Tu Aliado en Higiene y Seguridad',
      ctaPrimary: 'Cotización Gratis',
      ctaSecondary: 'Descargar Nuestro Folleto',
      metric1Label: 'Años de experiencia',
      metric2Label: 'Satisfacción del cliente',
      metric3Label: 'Soporte comercial',
      overlayTitle: 'Limpieza Comercial y Especializada',
      overlayDesc:
        'Protocolos aprobados por la EPA y estándares ecológicos adaptados a tus instalaciones.',
    },
    homeFeatures: [
      {
        id: 'protection',
        title: 'Protección + Desinfección',
        description:
          'Certificados para eliminar virus y bacterias dañinas con tecnología avanzada.',
        icon: 'ShieldCheck',
      },
      {
        id: 'industry',
        title: 'Soluciones por Industria',
        description:
          'Servicios de limpieza a la medida para oficinas, escuelas, gimnasios y más.',
        icon: 'Briefcase',
      },
      {
        id: 'guarantee',
        title: 'Garantía de Satisfacción',
        description:
          'Re-limpieza gratuita si no se cumplen los estándares en menos de 24 horas.',
        icon: 'UserCheck',
      },
    ],
    trust: {
      eyebrow: 'Por Qué Elegirnos',
      titleBefore: 'Confía en Nuestro Equipo Experto ',
      titleHighlight: 'y Recibe un Gran Servicio',
      intro:
        'Con décadas de experiencia comercial y protocolos auditados de seguridad, ofrecemos más que espacios impecables: brindamos tranquilidad confiable.',
      aboutCta: 'Conoce Más Sobre Nosotros',
      phoneLabel: 'Soporte Comercial',
      imageAlt:
        'Especialista comercial de Ordenana con guantes protectores desinfectando superficies de oficina',
      secondaryImageAlt:
        'Especialista en desinfección sanitizando superficies comerciales de alto contacto',
      featuredCardTitle: 'Especialistas Comerciales Certificados',
      featuredCardDesc:
        'Desinfectantes aprobados por la EPA y estándares Oro ISSA CIMS-GB en cada sitio.',
      calloutTitle: '¿Necesitas un Plan a tu Medida?',
      calloutCta: 'Solicitar Cotización',
      checklist: [
        {
          id: 'issa-epa',
          text: 'Certificación Oro ISSA CIMS-GB y protocolos de desinfección aprobados por la EPA.',
        },
        {
          id: 'trained-equipment',
          text: 'Personal capacitado, equipo comercial moderno y ejecución constante.',
        },
        {
          id: 'tailored-guarantee',
          text: 'Planes de limpieza a la medida respaldados por nuestra garantía de satisfacción.',
        },
      ],
    },
    homeShowcase: {
      eyebrow: 'Servicios Destacados',
      title: 'Nuestra Empresa Brinda el Mejor Servicio de Limpieza',
      subtitle:
        'Limpieza comercial diaria y desinfección certificada diseñada para espacios de trabajo modernos.',
      seeMore: 'Ver Más',
      seeDetails: 'SOLICITAR COTIZACIÓN',
      specializedEyebrow: 'Soluciones Especializadas',
      specializedTitle: 'Servicios Especializados',
      specializedSubtitle:
        'Servicios especializados de limpieza profunda, restauración y mantenimiento diseñados para entornos comerciales y residenciales exigentes.',
    },
    testimonials: {
      eyebrow: 'Testimonios',
      title: 'Lo Que Dicen Nuestros Clientes',
      subtitle:
        'La confianza de administradores de propiedades, clínicas médicas y líderes comerciales en toda California.',
      prevLabel: 'Testimonio anterior',
      nextLabel: 'Siguiente testimonio',
      items: [
        {
          id: 'laura-m',
          quote:
            "Gracias a Ordenana's, nuestras oficinas en San Francisco siempre lucen impecables. Su equipo es puntual, discreto y minucioso desde el primer día.",
          author: 'Laura Mendoza',
          role: 'Gerente de Oficina',
          company: 'Bayview Financial, SF',
          initials: 'LM',
          image: IMAGES.floorScrubber,
          imageAlt: 'Supervisor de limpieza Ordenana inspeccionando vestíbulo corporativo impecable',
        },
        {
          id: 'carlos-r',
          quote:
            "Confiamos en Ordenana's para la desinfección aprobada por la EPA en tres clínicas médicas. Su garantía de 24 horas y constancia son insuperables.",
          author: 'Dr. Carlos Rivera',
          role: 'Operaciones Clínicas',
          company: 'Pacific Coast Medical, LA',
          initials: 'CR',
          image: IMAGES.medicalSanitizing,
          imageAlt: 'Especialista en desinfección certificada manteniendo estándares clínicos',
        },
        {
          id: 'hannah-k',
          quote:
            'Desde limpiezas profundas post-construcción hasta lavado a presión y cristales, cumplen cada entrega a tiempo sin interrumpir a nuestros inquilinos.',
          author: 'Hannah Kim',
          role: 'Gerente de Propiedades',
          company: 'Sierra Properties, Sacramento',
          initials: 'HK',
          image: IMAGES.heroTeam,
          imageAlt: 'Equipo comercial preparando oficinas modernas para ocupación',
        },
        {
          id: 'david-m',
          quote:
            'Mantener nuestra bodega logística y oficinas administrativas era complejo. Ordenana’s nos brinda cuadrillas nocturnas confiables y pisos impecables.',
          author: 'David Morales',
          role: 'Director de Instalaciones',
          company: 'Harborview Logistics, San José',
          initials: 'DM',
          image: IMAGES.floorScrubber,
          imageAlt: 'Mantenimiento industrial de pisos en centro logístico comercial',
        },
        {
          id: 'rachel-v',
          quote:
            'Nuestros socios esperan vestidores y equipos desinfectados a diario. El equipo de Ordenana’s deja cada estudio y espejo impecable antes de abrir.',
          author: 'Rachel Vance',
          role: 'Gerente General',
          company: 'Coastline Athletic, San Diego',
          initials: 'RV',
          image: IMAGES.glovedCare,
          imageAlt: 'Especialista desinfectando superficies de gimnasio de alto contacto',
        },
        {
          id: 'marcus-s',
          quote:
            'La imagen del piso de ventas es clave. Su pulido de pisos, cristales sin marcas y soporte de mantenimiento mantienen impecable nuestra agencia.',
          author: 'Marcus Sterling',
          role: 'Director de Agencia',
          company: 'Pacific Auto, San Bernardino',
          initials: 'MS',
          image: IMAGES.windowCleaning,
          imageAlt: 'Mantenimiento comercial de cristales en agencia automotriz',
        },
      ],
    },
    faq: {
      eyebrow: 'Preguntas Frecuentes',
      title: 'Preguntas Frecuentes',
      subtitle:
        'Respuestas claras sobre nuestros estándares certificados de desinfección, horarios y garantías comerciales en California.',
      prompt: '¿Necesitas un plan de limpieza personalizado para más de una ubicación?',
      cta: 'Habla con nuestro equipo comercial',
      items: [
        {
          id: 'faq-guarantee',
          topic: 'Control de Calidad',
          question: '¿Cómo funciona su garantía de satisfacción de 24 horas?',
          answer:
            'Si algún área de tus instalaciones no cumple con nuestra lista de inspección, notifica a tu supervisor asignado y nuestro equipo regresará dentro de las 24 horas para limpiar nuevamente sin costo adicional.',
        },
        {
          id: 'faq-certifications',
          topic: 'Certificaciones y Seguridad',
          question: '¿Sus protocolos de desinfección están aprobados por la EPA y certificados CIMS-GB?',
          answer:
            'Sí. Ordenana’s Cleaning Services cuenta con Certificación Oro ISSA CIMS-GB y utiliza estrictamente desinfectantes de grado hospitalario de la Lista N de la EPA, microfibra codificada por color y filtros HEPA.',
        },
        {
          id: 'faq-after-hours',
          topic: 'Horarios y Seguridad',
          question: '¿Pueden limpiar fuera del horario laboral o los fines de semana?',
          answer:
            'Operamos los 7 días de la semana con turnos diurnos, nocturnos y de fin de semana. Cada especialista pasa verificación de antecedentes, porta uniforme y está capacitado en protocolos de alarmas y tarjetas de acceso.',
        },
        {
          id: 'faq-supplies',
          topic: 'Equipos e Insumos',
          question: '¿Debemos proporcionar los productos químicos o el equipo de limpieza?',
          answer:
            'No. Nosotros llevamos aspiradoras industriales, restregadoras de pisos, rociadores electrostáticos y soluciones certificadas Green Seal. También gestionamos el reabastecimiento de sanitarios y comedores si lo requieres.',
        },
        {
          id: 'faq-regions',
          topic: 'Cobertura en California',
          question: '¿Qué regiones de California cubren actualmente?',
          answer:
            'Nuestro equipo atiende San Francisco, San José, Sacramento, Los Angeles, San Bernardino y San Diego, con recorridos el mismo día y programación rápida en toda California.',
        },
        {
          id: 'faq-quote',
          topic: 'Propuestas y Contratos',
          question: '¿Qué tan rápido podemos recibir una cotización personalizada?',
          answer:
            'Tras enviar nuestro formulario de contacto o llamar al (951) 403-4384, agendamos una visita presencial o virtual en un día hábil y entregamos una propuesta transparente por área.',
        },
      ],
    },
    ctaBanner: {
      eyebrow: "ORDENANA'S • LIMPIEZA COMERCIAL",
      title: '¿Listo para un Espacio Más Limpio y Seguro?',
      subtitle:
        'Agenda una visita con nuestro equipo certificado en California y recibe una propuesta de limpieza comercial a la medida.',
      button: 'Cotización Gratis',
      imageAlt: "Equipo de limpieza comercial de Ordenana's Cleaning Services en una oficina moderna",
    },
    about: {
      heroEyebrow: 'NOSOTROS',
      heroTitle: 'Entregando excelencia, un espacio limpio a la vez',
      heroSubtitle: 'Experiencia en Limpieza a la Medida Respaldada por Décadas',
      heroCta: 'Cotización Gratis',
      historyEyebrow: 'Nuestra Historia',
      historyTitle: 'Historia de la Empresa',
      historyBody:
        "Fundada hace más de 30 años, ORDENANA'S CLEANING SERVICES se ha consolidado como un nombre de confianza en servicios de limpieza comercial. Nuestra misión es brindar servicios rápidos, confiables y profesionales que superen las expectativas de cada cliente.",
      missionTitle: 'Misión',
      missionBody:
        'Brindar servicios de limpieza comercial de primer nivel que realcen la presentación y el valor de tu propiedad.',
      visionTitle: 'Visión',
      visionBody:
        'Convertirnos en el proveedor líder de servicios de limpieza comercial en California, reconocidos por nuestra innovación y excelencia.',
      founderEyebrow: 'PERFIL DEL FUNDADOR',
      founderTitle: 'Perfil del Fundador',
      founderSubtitle:
        'Más de tres décadas de liderazgo práctico estableciendo el estándar en limpieza comercial en California.',
      founderQuote:
        '“Nuestra misión es ofrecer una limpieza que supere las expectativas, asegurando que cada espacio refleje profesionalismo y cuidado.”',
      founderBio:
        "Con más de 30 años de experiencia en la industria de la limpieza, Francisco ha posicionado a Ordenana's Cleaning Services como un referente de excelencia comercial. Su liderazgo y compromiso con la calidad han convertido a la empresa en un socio confiable para negocios en toda California.",
      founderRole: 'CEO y Fundador',
      founderExperienceLabel: 'Trayectoria',
      founderExperienceValue: '30+ años',
      founderRegionLabel: 'Cobertura',
      founderRegionValue: 'California, EE. UU.',
    },
    servicesPage: {
      heroEyebrow: 'SERVICIOS',
      heroTitle: 'Una amplia gama de servicios',
      heroSubtitle:
        'Con más de 30 años de experiencia, ofrecemos limpieza certificada adaptada a tu industria.',
      heroCta: 'Cotización Gratis',
      tabAll: 'Todos los Servicios',
      tabCommercial: 'Instalaciones Comerciales',
      tabSpecialized: 'Servicios Especializados',
      searchPlaceholder: 'Buscar servicios (ej. médico, gimnasio)...',
      searchAria: 'Buscar servicios de limpieza',
      clearSearchAria: 'Limpiar búsqueda',
      showingPrefix: 'Mostrando',
      serviceSingular: 'servicio',
      servicePlural: 'servicios',
      matchingPrefix: 'para',
      resetFilters: 'Restablecer filtros',
      emptyTitle: 'No se encontraron servicios coincidentes',
      emptyBody:
        'Prueba con otra palabra clave o consulta a nuestro equipo por planes de limpieza comercial a la medida.',
      emptyShowAll: 'Ver Todos los Servicios',
      emptyCustomScope: 'Solicitar Alcance Personalizado',
      standardHeading: 'Instalaciones Comerciales',
      commercialEyebrow: 'Industrias Principales',
      commercialSubtitle:
        'Programas diarios y semanales de limpieza diseñados para oficinas, escuelas, clínicas, comercios e instalaciones industriales.',
      commercialTag: 'Instalación Comercial',
      specializedHeading: 'Servicios Especializados',
      specializedEyebrow: 'Soluciones a la Medida',
      specializedSubtitle:
        'Restauración especializada, lavado exterior, cristales, limpieza residencial profunda y mantenimiento comercial bajo demanda.',
      specializedTag: 'Servicio Especializado',
      customBannerTag: 'Alcance Comercial Personalizado',
      cardCta: 'Solicitar Cotización',
    },
    standardServices: [
      {
        id: 'office-buildings',
        title: 'Edificios de Oficinas',
        homeDescription:
          'Mantenemos tu oficina limpia, profesional y acogedora—todos los días y en cada detalle.',
        description:
          'Desde el mantenimiento diario hasta la limpieza profunda, aseguramos que tu oficina sea higiénica, profesional y acogedora para empleados y clientes.',
        image: IMAGES.floorScrubber,
        imageAlt: 'Especialista puliendo pisos dentro del vestíbulo de una oficina corporativa',
        imagePosition: 'object-center',
        iconName: 'Building2',
        category: 'standard',
        featuredOnHome: true,
      },
      {
        id: 'educational-facilities',
        title: 'Centros Educativos',
        homeDescription:
          'Garantizamos un entorno limpio y seguro para estudiantes y personal.',
        description:
          'Ofrecemos limpieza y desinfección exhaustiva para crear un entorno de aprendizaje seguro para estudiantes y docentes.',
        image: IMAGES.heroTeam,
        imageAlt: 'Equipo de limpieza comercial aspirando y desinfectando escritorios escolares',
        imagePosition: 'object-left',
        iconName: 'GraduationCap',
        category: 'standard',
        featuredOnHome: true,
      },
      {
        id: 'fitness-centers',
        title: 'Gimnasios y Centros Fitness',
        homeDescription:
          'Mantenemos los equipos y vestidores limpios y listos para usar.',
        description:
          'Nuestra limpieza especializada garantiza que las máquinas y vestidores permanezcan desinfectados y listos para tus socios.',
        image: IMAGES.glovedCare,
        imageAlt: 'Personal con guantes protectores desinfectando superficies con paño de microfibra',
        imagePosition: 'object-center',
        iconName: 'Dumbbell',
        category: 'standard',
        featuredOnHome: true,
      },
      {
        id: 'restaurants',
        title: 'Restaurantes',
        description:
          'Desde comedores hasta cocinas, mantenemos la limpieza y el cumplimiento estricto de las normas sanitarias.',
        image: IMAGES.medicalSanitizing,
        imageAlt: 'Especialista desinfectando acero inoxidable y tarjas según normas sanitarias',
        imagePosition: 'object-right',
        iconName: 'Utensils',
        category: 'standard',
      },
      {
        id: 'warehouses',
        title: 'Bodegas y Almacenes',
        description:
          'Servicios de limpieza a gran escala para bodegas industriales, garantizando seguridad y eficiencia operativa.',
        image: IMAGES.warehouseCleaning,
        imageAlt: 'Personal de Ordenana operando restregadora de pisos y sanitizando mesas dentro de una bodega industrial',
        imagePosition: 'object-center',
        iconName: 'Warehouse',
        category: 'standard',
      },
      {
        id: 'medical-facilities',
        title: 'Instalaciones Médicas',
        description:
          'Protocolos de desinfección certificados para eliminar patógenos y proteger la seguridad de los pacientes.',
        image: IMAGES.medicalClinicCleaning,
        imageAlt: 'Personal de Ordenana sanitizando el mostrador de recepción y sillas de espera en una clínica médica',
        imagePosition: 'object-center',
        iconName: 'Hospital',
        category: 'standard',
      },
      {
        id: 'apartment-buildings',
        title: 'Edificios Residenciales',
        description:
          'Limpieza integral para áreas comunes, pasillos, elevadores y amenidades.',
        image: IMAGES.apartmentLobbyCleaning,
        imageAlt: 'Equipo de Ordenana aspirando alfombra y limpiando superficies en el vestíbulo de un edificio residencial',
        imagePosition: 'object-center',
        iconName: 'Building',
        category: 'standard',
      },
      {
        id: 'government-buildings',
        title: 'Edificios Gubernamentales',
        description:
          'Servicios de limpieza con altos estándares de seguridad adaptados a dependencias públicas.',
        image: IMAGES.governmentBuildingCleaning,
        imageAlt: 'Equipo de Ordenana puliendo pisos y desinfectando mostradores dentro de un edificio gubernamental',
        imagePosition: 'object-center',
        iconName: 'Landmark',
        category: 'standard',
      },
      {
        id: 'post-construction',
        title: 'Limpieza Post-Construcción',
        description:
          'Eliminación minuciosa de polvo, escombros y residuos tras proyectos de obra o remodelación.',
        image: IMAGES.postConstructionCleaning,
        imageAlt: 'Equipo de Ordenana aspirando polvo y limpiando mostradores recién terminados tras obra',
        imagePosition: 'object-center',
        iconName: 'HardHat',
        category: 'standard',
      },
      {
        id: 'auto-dealerships',
        title: 'Agencias Automotrices',
        description:
          'Limpieza impecable para salas de exhibición, incluyendo alfombras, ventanales y áreas exteriores.',
        image: IMAGES.autoDealershipCleaning,
        imageAlt: 'Equipo de Ordenana aspirando alfombra y limpiando mamparas de vidrio en una agencia automotriz',
        imagePosition: 'object-center',
        iconName: 'Car',
        category: 'standard',
        division: 'commercial',
      },
      {
        id: 'business-maintenance-repair',
        title: 'Mantenimiento y Reparación Comercial',
        description:
          'Mantenimiento preventivo de instalaciones, carpintería ligera, resanes, iluminación y reparación de herrajes comerciales para que tu negocio opere sin contratiempos.',
        image: IMAGES.commercialMaintenanceRepair,
        imageAlt: 'Técnicos de Ordenana reparando herrajes de puerta de vidrio y realizando mantenimiento en un pasillo comercial',
        imagePosition: 'object-center',
        iconName: 'Wrench',
        category: 'standard',
        division: 'maintenance',
      },
    ],
    specializedServices: [
      {
        id: 'deep-cleaning-post-construction',
        title: 'Limpieza Profunda Post-Construcción',
        homeDescription:
          'Nuestra limpieza profunda deja las propiedades impecables para entrega o mudanza.',
        description:
          'Nuestro servicio de limpieza profunda deja cada rincón impecable tras la obra, ideal para preparación inmobiliaria o entrega inmediata.',
        image: IMAGES.deepPostConstructionCleaning,
        imageAlt: 'Equipo de Ordenana aspirando polvo fino y limpiando cubiertas recién instaladas en obra nueva',
        imagePosition: 'object-center',
        iconName: 'Grid3x3',
        category: 'specialized',
        division: 'specialized',
        featuredOnHome: true,
      },
      {
        id: 'pressure-washing',
        title: 'Servicios de Lavado a Presión',
        homeDescription:
          'Ofrecemos lavado de alta presión para vidrios, muros y edificios impecables.',
        description:
          'Utilizamos equipo certificado para lavado a alta presión de fachadas, cristales y muros completos, logrando una apariencia renovada.',
        image: IMAGES.pressureWashingCrew,
        imageAlt: 'Equipo de Ordenana realizando lavado a alta presión en fachada y banqueta de edificio comercial',
        imagePosition: 'object-center',
        iconName: 'Droplets',
        category: 'specialized',
        division: 'specialized',
        featuredOnHome: true,
      },
      {
        id: 'carpet-curtain-window',
        title: 'Limpieza de Alfombras y Cortinas',
        homeDescription:
          'Limpieza profunda y desinfección para alfombras y cortinas, eliminando polvo, manchas y alérgenos en espacios comerciales.',
        description:
          'Limpieza profunda y desinfección para alfombras y cortinas, eliminando polvo, manchas y alérgenos en espacios comerciales.',
        image: IMAGES.carpetCurtainCleaning,
        imageAlt: 'Equipo de Ordenana limpiando cortinas a vapor y lavando alfombras comerciales en sala ejecutiva',
        imagePosition: 'object-center',
        iconName: 'Sparkles',
        category: 'specialized',
        division: 'specialized',
        featuredOnHome: true,
      },
      {
        id: 'disinfection-services',
        title: 'Servicios de Desinfección',
        description:
          'Desinfección electrostática y tecnología UV-Care para eliminar patógenos en entornos sensibles como hospitales y escuelas.',
        image: IMAGES.disinfectionClinic,
        imageAlt: 'Equipo de Ordenana realizando desinfección electrostática y con luz UV en sala de espera clínica',
        imagePosition: 'object-center',
        iconName: 'ShieldPlus',
        category: 'specialized',
        division: 'specialized',
      },
      {
        id: 'house-cleaning',
        title: 'Limpieza del Hogar',
        description:
          'Limpieza residencial profunda para casas y residencias ejecutivas—cocinas, baños, salas y detallado de superficies ecológicas en visitas únicas o recurrentes.',
        image: IMAGES.houseCleaning,
        imageAlt: 'Equipo residencial de Ordenana limpiando cubiertas de cocina y sacudiendo en un hogar moderno',
        imagePosition: 'object-center',
        iconName: 'Home',
        category: 'specialized',
        division: 'residential',
      },
      {
        id: 'window-cleaning',
        title: 'Limpieza de Ventanas',
        description:
          'Limpieza sin marcas en vidrios interiores y exteriores, escaparates, domos y ventanales de varios niveles con agua purificada.',
        image: IMAGES.windowCleaningCrew,
        imageAlt: 'Equipo de Ordenana lavando ventanales comerciales con pértiga de agua purificada y detallando puertas de vidrio',
        imagePosition: 'object-center',
        iconName: 'Grid2x2',
        category: 'specialized',
        division: 'specialized',
      },
      {
        id: 'auto-detailing',
        title: 'Detallado Automotriz',
        description:
          'Lavado profundo de interiores, hidratación de piel, lavado exterior a mano, pulido de pintura y protección cerámica para flotillas y vehículos particulares.',
        image: IMAGES.autoDetailing,
        imageAlt: 'Especialista en detallado automotriz puliendo un sedán azul marino en bahía iluminada',
        imagePosition: 'object-center',
        iconName: 'CarFront',
        category: 'specialized',
        division: 'automotive',
      },
      {
        id: 'specialized-requests',
        title: 'Solicitudes de Limpieza Especializada',
        description:
          'Soluciones personalizadas adaptadas a las necesidades únicas de cada industria, incluyendo plantas industriales, restaurantes y oficinas administrativas.',
        image: IMAGES.floorScrubber,
        imageAlt: 'Equipo de limpieza comercial preparando servicio personalizado en sitio',
        imagePosition: 'object-center',
        iconName: 'SlidersHorizontal',
        category: 'specialized',
        division: 'specialized',
      },
    ],
    contact: {
      heroEyebrow: 'CONTÁCTANOS',
      heroTitle: 'Conéctate con nosotros',
      heroSubtitle:
        "¡Estamos aquí para ayudarte! Comunícate con el equipo de Ordenana's Cleaning y nos pondremos en contacto contigo lo antes posible.",
      heroCta: 'Explorar Servicios',
      formEyebrow: 'SOLICITAR COTIZACIÓN',
      formTitle: 'Agenda Una Visita Comercial',
      formSubtitle:
        'Cuéntanos sobre tus instalaciones y necesidades de limpieza; te responderemos en menos de un día hábil.',
      fullNameLabel: 'Nombre Completo',
      fullNamePlaceholder: 'Ingresa tu nombre completo',
      firstNameLabel: 'Nombre',
      firstNamePlaceholder: 'Ingresa tu nombre',
      lastNameLabel: 'Apellido',
      lastNamePlaceholder: 'Ingresa tu apellido',
      emailLabel: 'Correo Electrónico',
      emailPlaceholder: 'Ingresa tu correo',
      phoneLabel: 'Teléfono',
      phonePlaceholder: 'Ingresa tu número de teléfono',
      serviceLabel: 'Servicio / Servicio especializado',
      serviceDropdownLabel: 'Servicio',
      servicePlaceholder: 'Selecciona un servicio de limpieza',
      commercialGroup: 'Servicios Comerciales',
      specializedGroup: 'Servicios Especializados',
      messageLabel: 'Mensaje',
      messagePlaceholder: 'Cuéntanos sobre los metros cuadrados, horarios o necesidades de limpieza...',
      sendButton: 'Enviar',
      sendMessageButton: 'Enviar Mensaje',
      responseNote: 'Respuesta en 1 día hábil · Visita sin costo',
      detailsTitle: 'Más Detalles de Contacto',
      detailsSubtitle:
        '¿Prefieres comunicarte directamente con nosotros? Llámanos o escríbenos por correo.',
      callEyebrow: 'LLÁMANOS',
      emailEyebrow: 'ESCRÍBENOS',
      followUsEyebrow: 'SÍGUENOS',
      facebookAria: "Sigue a Ordenana's Cleaning Services en Facebook",
      instagramAria: "Sigue a Ordenana's Cleaning Services en Instagram",
      phoneCardTitle: 'Teléfono',
      phoneSublabel: 'Línea Comercial Directa',
      emailCardTitle: 'Correo Electrónico',
      emailSublabel: 'Cotizaciones y Visitas Técnicas',
      serviceAreasEyebrow: 'COBERTURA EN CALIFORNIA',
      serviceAreasTitle: 'Áreas de Servicio',
      serviceAreasSubtitle:
        'Conoce las ciudades de California donde brindamos servicios de limpieza comercial y especializada.',
      serviceAreasLine1: 'Áreas de',
      serviceAreasLine2: 'Servicio',
      prevCityLabel: 'Ciudad anterior en California',
      nextCityLabel: 'Siguiente ciudad en California',
      errors: {
        fullName: 'Por favor ingresa tu nombre completo.',
        firstName: 'Por favor ingresa tu nombre.',
        lastName: 'Por favor ingresa tu apellido.',
        emailRequired: 'Por favor ingresa tu correo electrónico.',
        emailInvalid: 'Por favor ingresa un correo electrónico válido.',
        phoneRequired: 'Por favor ingresa tu número de teléfono.',
        phoneMin: 'Por favor ingresa al menos 7 dígitos para tu teléfono.',
        service: 'Por favor selecciona un servicio.',
      },
    },
    serviceAreas: [
      {
        id: 'san-francisco',
        name: 'San Francisco',
        region: 'Área de la Bahía y Península',
        hubAddress: 'Distrito Financiero y SOMA, San Francisco',
        responseTime: 'Visitas el mismo día',
        coverageNote:
          'Distrito Financiero, SOMA, Oakland y torres corporativas de Silicon Valley.',
        image: IMAGES.heroTeam,
        imageAlt: 'Equipo de limpieza comercial en una oficina moderna de San Francisco',
        x: 112,
        y: 162,
        labelOffset: { dx: 12, dy: -6 },
      },
      {
        id: 'sacramento',
        name: 'Sacramento',
        region: 'Valle Central y Región Capital',
        hubAddress: 'Distrito Capitol Mall y Midtown, Sacramento',
        responseTime: 'Respuesta en 24 h',
        coverageNote:
          'Centro de Sacramento, Roseville, Elk Grove y dependencias públicas.',
        image: IMAGES.businessMaintenance,
        imageAlt: 'Especialista realizando mantenimiento de interiores corporativos en Sacramento',
        x: 174,
        y: 118,
        labelOffset: { dx: 12, dy: 4 },
      },
      {
        id: 'san-jose',
        name: 'San José',
        region: 'South Bay y Corredor Tecnológico',
        hubAddress: 'Corredor North First Street, San José',
        responseTime: 'Cotización el mismo día',
        coverageNote:
          'Santa Clara, Palo Alto, campus corporativos en Cupertino y centros logísticos.',
        image: IMAGES.floorScrubber,
        imageAlt: 'Especialista puliendo pisos en vestíbulo corporativo de San José',
        x: 132,
        y: 196,
        labelOffset: { dx: 12, dy: 5 },
      },
      {
        id: 'los-angeles',
        name: 'Los Angeles',
        region: 'Zona Metropolitana de Los Angeles',
        hubAddress: 'Centro de LA y Westside, Los Angeles',
        responseTime: 'Visitas el mismo día',
        coverageNote:
          'Centro de LA, Santa Monica, Pasadena y torres comerciales en Burbank.',
        image: IMAGES.windowCleaning,
        imageAlt: 'Especialista limpiando ventanales de piso a techo en oficinas de Los Angeles',
        x: 248,
        y: 318,
        labelOffset: { dx: -82, dy: 6 },
      },
      {
        id: 'san-bernardino',
        name: 'San Bernardino',
        region: 'Inland Empire',
        hubAddress: 'Corredor Inland Empire, San Bernardino',
        responseTime: 'Respuesta en 24 h',
        coverageNote:
          'Riverside, centros de distribución en Ontario y parques industriales.',
        image: IMAGES.pressureWashing,
        imageAlt: 'Equipo de lavado a presión atendiendo complejo comercial en San Bernardino',
        x: 294,
        y: 314,
        labelOffset: { dx: 10, dy: -8 },
      },
      {
        id: 'san-diego',
        name: 'San Diego',
        region: 'Costa Sur',
        hubAddress: 'La Jolla y Sorrento Valley, San Diego',
        responseTime: 'Visitas al día siguiente',
        coverageNote:
          'Clínicas médicas en La Jolla, laboratorios en Sorrento Valley y hotelería.',
        image: IMAGES.medicalSanitizing,
        imageAlt: 'Especialista en desinfección atendiendo clínica moderna en San Diego',
        x: 288,
        y: 368,
        labelOffset: { dx: -74, dy: 5 },
      },
    ],
    thankYou: {
      title: '¡Gracias por contactarnos!',
      messageWithService: (service, firstName) =>
        `Hemos recibido tu solicitud para ${service}, ${firstName}, y nos comunicaremos contigo muy pronto.`,
      messageDefault:
        'Hemos recibido tu información y nos pondremos en contacto contigo muy pronto.',
      backHome: 'Volver al Inicio',
    },
    footer: {
      summary:
        'Más de 30 años brindando servicios certificados de limpieza comercial y especializada en California.',
      followUs: 'Síguenos',
      socialToast: (network) => `Abriendo perfil de Ordenana's en ${network}`,
      navigationTitle: 'Navegación',
      requestQuote: 'Solicitar Cotización',
      strategicAlliance: 'Alianza Estratégica',
      techPartners: 'Socios de Tecnología en Limpieza',
      anago: 'Aliados con Anago',
      serviceAreas: 'Áreas de Servicio',
      legalCompliance: 'Legal y Cumplimiento',
      certifications: 'Certificaciones',
      sustainability: 'Reportes de Sustentabilidad',
      privacy: 'Política de Privacidad',
      license: 'Licencia: #JL123456',
      copyright:
        "Copyright © 2025 Ordenana's Cleaning Services. Todos los derechos reservados.",
      wordmarkTagline: 'Excelencia en Limpieza Comercial',
    },
    modals: {
      brochure: {
        title: "Folleto de Ordenana's Cleaning Services",
        subtitle:
          'Más de 30 años de excelencia certificada en limpieza comercial en toda California.',
        bullets: [
          'Cobertura integral para Oficinas, Campus Educativos, Clínicas Médicas, Gimnasios, Bodegas y Restaurantes.',
          'Certificación Oro ISSA CIMS-GB y desinfección electrostática y UV-Care aprobada por la EPA.',
          'Garantía de Satisfacción de 24 Horas con re-limpieza sin costo si algún punto no cumple el estándar.',
          'Atención en San Francisco, Sacramento, San José, Los Angeles, San Bernardino y San Diego.',
        ],
        actionLabel: 'Descargar Folleto (.txt)',
      },
      'tech-partners': {
        title: 'Socios de Tecnología en Limpieza',
        subtitle:
          'Equipos modernos e inspección digital para lograr higiene medible.',
        bullets: [
          'Aspiradoras con filtración HEPA multietapa y restregadoras automáticas de baja humedad.',
          'Rociadores electrostáticos y sistemas de sanitización UV-C para zonas de alto tráfico.',
          'Listas de verificación digitales que confirman cada tarea completada tras cada turno.',
        ],
      },
      anago: {
        title: 'Aliados con Anago',
        subtitle:
          'Alianza comercial estratégica que amplía nuestra cobertura empresarial en California.',
        bullets: [
          'Estándares unificados de aseguramiento de calidad para portafolios corporativos y comerciales.',
          'Respuesta ágil y respaldo de personal para un servicio sin interrupciones.',
          'Adquisición compartida de insumos ecológicos y capacitación continua en seguridad.',
        ],
      },
      certifications: {
        title: 'Certificaciones y Estándares',
        subtitle:
          'Credenciales verificadas de la industria para clientes corporativos, médicos y educativos.',
        bullets: [
          'Certificación Oro ISSA CIMS-GB (Estándar de Gestión de Limpieza – Edificios Verdes).',
          'Protocolos de desinfección de grado hospitalario aprobados en la Lista N de la EPA.',
          'Cuadrillas capacitadas bajo normas OSHA de seguridad e higiene laboral.',
        ],
      },
      sustainability: {
        title: 'Reportes de Sustentabilidad',
        subtitle:
          'Comprometidos con soluciones biodegradables bajas en VOC y ahorro de agua.',
        bullets: [
          'Productos de limpieza diaria 100% certificados Green Seal y EPA Safer Choice.',
          'Sistemas de microfibra por código de color que reducen residuos de papel en más de 60%.',
          'Prácticas de recuperación en lavado a presión conformes a normativas municipales de California.',
        ],
      },
      privacy: {
        title: 'Política de Privacidad',
        subtitle:
          'Cómo Ordenana’s Cleaning Services protege los datos de clientes y solicitudes.',
        bullets: [
          'Los datos enviados en el formulario se usan exclusivamente para agendar visitas y preparar propuestas.',
          'Los protocolos de seguridad, accesos y planos de cada cliente se mantienen bajo estricta confidencialidad.',
          'Nunca vendemos ni compartimos datos comerciales o personales con terceros.',
        ],
      },
      license: {
        title: 'Licencia Comercial de California #JL123456',
        subtitle:
          'Contratista comercial de limpieza licenciado, afianzado y asegurado.',
        bullets: [
          'Registro vigente bajo la Ley de Protección a Trabajadores de Servicios de Propiedad en California (#JL123456).',
          'Cobertura integral de responsabilidad civil general y compensación laboral.',
          'Especialistas W-2 uniformados y con verificación de antecedentes asignados a cada cuenta.',
        ],
      },
      requestQuote: 'Solicitar Cotización Gratis',
      closeModal: 'Cerrar ventana',
      brochureFilename: 'Ordenanas-Cleaning-Services-Folleto-ES.txt',
      brochureFileContent: [
        "ORDENANA'S CLEANING SERVICES - FOLLETO DE CAPACIDADES COMERCIALES",
        '==================================================================',
        '',
        'Más de 30 Años de Excelencia en Servicios de Limpieza en California',
        'Licencia: #JL123456 | Certificación Oro ISSA CIMS-GB | Desinfección Aprobada por la EPA',
        '',
        'SERVICIOS COMERCIALES PRINCIPALES:',
        '- Edificios de Oficinas y Campus Corporativos',
        '- Centros Educativos y Escuelas',
        '- Gimnasios y Vestidores',
        '- Restaurantes y Cumplimiento Sanitario',
        '- Bodegas y Plantas Industriales',
        '- Instalaciones Médicas y Clínicas',
        '- Edificios Residenciales y Gubernamentales',
        '- Limpieza Post-Construcción y Agencias Automotrices',
        '',
        'SERVICIOS ESPECIALIZADOS:',
        '- Limpieza Profunda Post-Construcción',
        '- Lavado a Alta Presión de Exteriores',
        '- Limpieza de Alfombras y Cortinas',
        '- Limpieza de Ventanas',
        '- Desinfección Electrostática y UV-Care',
        '',
        'ÁREAS DE SERVICIO:',
        'San Francisco | Sacramento | San José | Los Angeles | San Bernardino | San Diego',
        '',
        'CONTÁCTANOS:',
        'Teléfono: (951) 403-4384',
        'Correo: customer@ordenanascleaning.us',
      ].join('\n'),
    },
  },
};
