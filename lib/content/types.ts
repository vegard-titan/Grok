export type Faq = { question: string; answer: string };

export type SpecRow = { label: string; value: string };

export type ContentSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type EquipmentItem = {
  slug: string;
  name: string;
  shortName: string;
  title: string;
  description: string;
  summary: string;
  capacity: string;
  fuels: string;
  bestFor: string;
  specs: SpecRow[];
  sections: ContentSection[];
  faqs: Faq[];
  relatedLocations: string[];
  relatedIndustries: string[];
};

export type LocationItem = {
  slug: string;
  name: string;
  h1?: string;
  title: string;
  absoluteTitle?: boolean;
  description: string;
  summary: string;
  corridors: string[];
  typicalWork: string[];
  sections: ContentSection[];
  faqs: Faq[];
  relatedEquipment: string[];
};

export type IndustryItem = {
  slug: string;
  name: string;
  h1?: string;
  title: string;
  absoluteTitle?: boolean;
  description: string;
  summary: string;
  sections: ContentSection[];
  faqs: Faq[];
  relatedEquipment: string[];
  relatedLocations: string[];
};

export type GuideItem = {
  slug: string;
  name: string;
  title: string;
  description: string;
  summary: string;
  sections: ContentSection[];
  faqs: Faq[];
};
