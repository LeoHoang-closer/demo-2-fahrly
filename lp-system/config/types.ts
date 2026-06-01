export type SectionHeroCopy = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryCtaLabel: string;
  secondaryCtaLabel?: string;
};

export type HeroVariant = 'hero-split-phone' | 'hero-centered-area' | 'hero-text-contact';

export type SectionValuePropsCopy = {
  heading: string;
  subtitle: string;
  items: {
    title: string;
    body: string;
  }[];
};

export type SectionFeaturesCopy = {
  heading: string;
  subtitle: string;
  items: {
    title: string;
    body: string;
  }[];
};

export type SectionPricingCopy = {
  heading: string;
  subtitle: string;
  plans: {
    name: string;
    tier?: string;
    price: string;
    note?: string;
    description?: string;
    features: string[];
    perUser?: string;
    ctaLabel: string;
  }[];
};

export type SectionFAQCopy = {
  heading: string;
  subtitle: string;
  items: {
    question: string;
    answer: string;
  }[];
};

export type SectionFinalCtaCopy = {
  heading: string;
  subtitle: string;
  ctaLabel: string;
};

export type SectionTestimonialsCopy = {
  heading: string;
  subtitle: string;
  testimonials: {
    quote: string;
    name: string;
    role: string;
    metric?: string;
  }[];
};

export type SectionDeepDiveCopy = {
  heading: string;
  subtitle: string;
  steps: {
    title: string;
    body: string;
  }[];
};

export type SectionUseCasesCopy = {
  heading: string;
  subtitle: string;
  items: {
    title: string;
    body: string;
  }[];
};

export type SectionIntegrationsCopy = {
  heading: string;
  subtitle: string;
  integrations: {
    name: string;
  }[];
};

export type SectionSecurityCopy = {
  heading: string;
  subtitle: string;
  items: {
    title: string;
    body: string;
  }[];
};

export type SectionMetricsCopy = {
  heading: string;
  subtitle: string;
  metrics: {
    value: string;
    label: string;
    description: string;
  }[];
};

export type MockDashboardCopy = {
  user: string;
  sidebar: string[];
  pageTitle: string;
  metrics: {
    label: string;
    value: string;
    trend?: string;
  }[];
  table: {
    title: string;
    columns: string[];
    rows: string[][];
  };
  liveFleetMapTitle?: string;
  drivers?: {
    initials: string;
    name: string;
    status: string;
  }[];
  quickInsights?: {
    topPerformer?: { amount: string; note: string };
    fleetStatus?: number[];
    todaysPerformance?: { avgFare?: string; avgPerHour?: string };
  };
};

export type PageCopyConfig = {
  headerLinks?: {
    brand?: string;
    links?: { label: string; href: string }[];
    endLabel?: string;
  };
  brand?: {
    logo?: string;
    name?: string;
    productSections?: string[];
  };
  hero: SectionHeroCopy;
  valueProps: SectionValuePropsCopy;
  features: SectionFeaturesCopy;
  deepDive?: SectionDeepDiveCopy;
  useCases?: SectionUseCasesCopy;
  integrations?: SectionIntegrationsCopy;
  security?: SectionSecurityCopy;
  metrics?: SectionMetricsCopy;
  testimonials?: SectionTestimonialsCopy;
  pricing?: SectionPricingCopy;
  faq?: SectionFAQCopy;
  finalCta: SectionFinalCtaCopy;
  mockDashboard?: MockDashboardCopy;
  footer?: {
    copyright?: string;
    links?: { label: string; href: string }[];
  };
};

