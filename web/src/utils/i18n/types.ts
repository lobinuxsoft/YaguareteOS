export interface IncludesGroup {
  title: string;
  svg: string;
  note?: string;
  items: { name: string; detail: string }[];
}

export interface AudienceCard {
  title: string;
  intro: string;
  points: string[];
  note?: string;
}

export interface InstallStep {
  title: string;
  content: string;
  code?: string;
}

export interface FeatureCard {
  heading: string;
  content: string;
  svg: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Translations {
  meta: {
    pageTitle: string;
    ogTitle: string;
    description: string;
  };
  hero: {
    titlePrefix: string;
    titleSuffix: string;
    subTitle: string;
    badge: string;
    primaryBtn: string;
    secondaryBtn: string;
    facts: { label: string; value: string }[];
  };
  includes: {
    title: string;
    subTitle: string;
    groups: IncludesGroup[];
  };
  audience: {
    title: string;
    cards: AudienceCard[];
  };
  download: {
    title: string;
    subTitle: string;
    versionLabel: string;
    sizeLabel: string;
    dateLabel: string;
    archLabel: string;
    button: string;
    releases: string;
    updateNote: string;
    steps: InstallStep[];
    rebaseTitle: string;
    rebaseText: string;
    keyLink: string;
  };
  stack: {
    title: string;
    subTitle: string;
    features: FeatureCard[];
  };
  faq: {
    title: string;
    subTitle: string;
    items: FaqItem[];
  };
}
