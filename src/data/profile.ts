// The sample has hand-set line breaks. Any other headline flows automatically.
export const posterLines = ['I CREATE DIGITAL', 'EXPERIENCES', 'THAT MAKE', 'IDEAS MATTER.'];

export type PortraitSettings = {
  src: string;
  x: number;
  y: number;
  zoom: number;
};

export const defaultProfile = {
  name: 'Alex Morgan',
  title: 'Creative Designer & Developer',
  location: 'London, UK',
  headline: posterLines.join(' '),
  bio: 'A multidisciplinary creative professional combining thoughtful design, technology, and visual storytelling to create meaningful digital experiences.',
  email: 'hello@foliox.design',
  available: true,
  accent: '#465BFF',
  orbit: true,
  portrait: null as PortraitSettings | null,
  monochrome: true,
  instagram: 'https://www.instagram.com/',
  dribbble: 'https://dribbble.com/',
  linkedin: 'https://www.linkedin.com/',
};

export type Profile = typeof defaultProfile;
export type Theme = 'light' | 'dark';
export const socialNetworks = ['instagram', 'dribbble', 'linkedin'] as const;
export const socialNames = { instagram: 'Instagram', dribbble: 'Dribbble', linkedin: 'LinkedIn' };

export const mainLinks = [
  ['/work', 'Work'],
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/journal', 'Journal'],
  ['/contact', 'Contact'],
];
export const moreLinks = [
  ['/experience', 'Experience'],
  ['/skills', 'Skills & tools'],
  ['/testimonials', 'Testimonials'],
  ['/customize', 'Customize FolioX'],
];
