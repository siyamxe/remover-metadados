/**
 * Page level copy for the localized Phase 1 pages: titles, meta
 * descriptions, headings, body sections, FAQ items and tool About text.
 * Authored per locale with native phrasing and the verified keyword
 * targets for each market. Site copy rule applies in every language:
 * no hyphens or dashes in visible copy, ranges written out in words,
 * middot used only as a separator in short labels.
 */

export interface FaqItem {
  q: string;
  a: string;
}

export interface ToolContent {
  metaTitle: string;
  metaDesc: string;
  h1: string;
  lede: string;
  howtoTitle: string;
  howtoSteps: string[];
  aboutTitle: string;
  aboutParas: string[];
  schemaName: string;
  schemaDesc: string;
  faqSub?: string;
  faqItems?: FaqItem[];
}

export interface HomeAboutSection {
  h: string;
  p: string;
}

export interface TableRow {
  file: string;
  carries: string;
  status: 'clean' | 'view';
  label: string;
}

export interface HomeContent {
  metaTitle: string;
  metaDesc: string;
  heroH1: string;
  heroSub: string;
  /** Pill above the hero h1, preview heroBadge. */
  heroBadge: string;
  /** Bold line above the hero sub, preview "Grátis · Sem cadastro · Sem envio". */
  heroStrong: string;
  howtoTitle: string;
  howtoSteps: string[];
  faqSub: string;
  faqItems: FaqItem[];
  aboutHeading: string;
  aboutIntro: string[];
  aboutSections: HomeAboutSection[];
  schemaDesc: string;
  /** Preview pastel trio: what goes out, what stays, where it stays. */
  pastels: BenefitItem[];
  /** Comparison table: what each file type carries. */
  tableKicker: string;
  tableCols: [string, string, string];
  tableRows: TableRow[];
  /** CTA banner at the end of the page. */
  ctaTitle: string;
  ctaBtn: string;
}

export interface HubContent {
  metaTitle: string;
  metaDesc: string;
  h1: string;
  lede: string;
  colImage: string;
  colDocs: string;
  labelRemoveImage: string;
  labelRemovePdf: string;
  labelViewMetadata: string;
  labelEditMetadata: string;
}

export interface BenefitItem {
  title: string;
  text: string;
}

export interface ChromeContent {
  brand: string;
  groupRemove: string;
  groupView: string;
  toolRemoveImage: string;
  toolRemovePdf: string;
  toolViewMetadata: string;
  toolEditMetadata: string;
  toolsHub: string;
  footerTools: string;
  footerPages: string;
  footerLegal: string;
  linkTools: string;
  linkContact: string;
  linkPrivacy: string;
  linkTerms: string;
  footerNote: string;
  rightsReserved: string;
  faqHeading: string;
  benefits: BenefitItem[];
}

export interface LocaleContent {
  chrome: ChromeContent;
  home: HomeContent;
  hub: HubContent;
  tools: {
    removeImage: ToolContent;
    removePdf: ToolContent;
    viewMetadata: ToolContent;
    editMetadata: ToolContent;
  };
}

/** English chrome strings. */
export const EN_CHROME: ChromeContent = {
  brand: 'Remove Metadata',
  groupRemove: 'Remove',
  groupView: 'View',
  toolRemoveImage: 'Remove Metadata from Image',
  toolRemovePdf: 'Remove PDF Metadata',
  toolViewMetadata: 'View Metadata',
  toolEditMetadata: 'Edit Metadata',
  toolsHub: 'Tools',
  footerTools: 'Tools',
  footerPages: 'Pages',
  footerLegal: 'Legal',
  linkTools: 'Tools',
  linkContact: 'Contact',
  linkPrivacy: 'Privacy Policy',
  linkTerms: 'Terms',
  footerNote: 'Everything runs locally in your browser, nothing is uploaded, stored or shared.',
  rightsReserved: 'Remove Metadata. All rights reserved.',
  faqHeading: 'Frequently Asked Questions',
  benefits: [
    { title: 'Private by design', text: 'Nothing is uploaded, everything runs in your browser.' },
    { title: 'No sign up, unlimited files', text: 'Free to use, no limit, no sign up.' },
    { title: 'Lossless cleaning', text: 'Pixels and pages stay exactly as they were, only the hidden fields go.' },
  ],
};
