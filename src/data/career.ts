export const timeline = [
  {
    years: '2023 - Present',
    role: 'Independent designer & developer',
    company: 'Freelance',
    place: 'London / Remote',
    detail:
      'I partner directly with founders and creative teams on complete digital identities, from the first sketches to front-end delivery. Recent projects include Forma, Phase and Still Skin.',
  },
  {
    years: '2021 - 2023',
    role: 'Senior digital designer',
    company: 'Field Office',
    place: 'London, UK',
    detail:
      'Led a small multidisciplinary team designing cultural websites and commerce experiences. I introduced browser-based critiques and mentored two junior designers.',
  },
  {
    years: '2019 - 2021',
    role: 'Product designer',
    company: 'Common Ground',
    place: 'Amsterdam, NL',
    detail:
      'Worked with a research lead and four engineers to redesign subscription products for independent publishers. Built the first shared pattern library for editorial teams.',
  },
  {
    years: '2018 - 2019',
    role: 'Frontend developer',
    company: 'Studio Parcel',
    place: 'London, UK',
    detail:
      'Translated expressive campaign designs into responsive websites, with a focus on motion prototypes, performance budgets and accessible navigation.',
  },
  {
    years: '2016 - 2018',
    role: 'Graphic designer',
    company: 'North & Vale',
    place: 'Bristol, UK',
    detail:
      'Designed publications and visual identities for festivals and small arts organisations. Worked with print partners on everything from paper tests to final press checks.',
  },
  {
    years: '2015 - 2016',
    role: 'Design intern',
    company: 'Fold Press',
    place: 'Bristol, UK',
    detail:
      "Prepared images, drew type specimens and helped build the print shop's first online catalogue. A small project that started my interest in writing code.",
  },
];

export const education = [
  ['2013 - 2016', 'BA (Hons) Visual Communication', 'Westbridge School of Art'],
  ['2018', 'Creative Coding Intensive', 'Open Studio Workshops'],
];

export const certifications = [
  ['2024', 'Accessible Interface Design', 'Inclusive Web Institute'],
  ['2022', 'Qualitative Research for Products', 'Process School'],
];

export const achievements = [
  ['2025', 'Exhibited Intervals, a series of architectural studies, in a two-room gallery show.'],
  ['2024', 'Led a workshop on building digital identities with variable type at Grid Assembly.'],
  ['2022', 'Established a paid placement programme for emerging designers at Field Office.'],
];

export const skills = [
  {
    title: 'Design',
    description:
      'From flow maps to final pixels, I use a small set of tools to make decisions visible and easy to discuss.',
    items: [
      { name: 'Figma', level: 96, detail: 'Interface design, component libraries and shared prototypes.' },
      { name: 'Adobe Photoshop', level: 90, detail: 'Image treatment, compositing and campaign mockups.' },
      { name: 'Adobe Illustrator', level: 88, detail: 'Vector artwork, lettering and brand marks.' },
      { name: 'Adobe XD', level: 78, detail: 'Legacy product files and click-through prototyping.' },
    ],
  },
  {
    title: 'Development',
    description:
      'I write semantic interfaces and work in the browser early, where the design meets real data, devices and people.',
    items: [
      { name: 'HTML', level: 97, detail: 'Semantic structure, forms and accessible content.' },
      { name: 'CSS', level: 95, detail: 'Responsive layouts, art direction and animation.' },
      { name: 'JavaScript', level: 88, detail: 'Interaction logic and browser APIs.' },
      { name: 'React', level: 91, detail: 'Component architecture and stateful experiences.' },
      { name: 'Tailwind CSS', level: 93, detail: 'Design tokens and consistent utility systems.' },
    ],
  },
  {
    title: 'Creative',
    description:
      'A visual identity needs to hold together across a book, a screen and a street poster. I work on the ideas that connect them.',
    items: [
      { name: 'Branding', level: 92, detail: 'Visual identity systems and guidelines.' },
      { name: 'Typography', level: 95, detail: 'Type selection, scale and editorial composition.' },
      { name: 'Visual storytelling', level: 94, detail: 'Narrative, image direction and pacing.' },
      { name: 'Design systems', level: 90, detail: 'Tokens, patterns and practical documentation.' },
      { name: 'Prototyping', level: 96, detail: 'Rapid experiments with real interactions.' },
    ],
  },
];
export const tools = skills.slice(0, 2).flatMap((group) => group.items.map((item) => item.name));

export const testimonials = [
  {
    name: 'Mira Tanaka',
    role: 'Design director',
    project: 'forma',
    quote:
      'The first time we walked through the site, it felt like walking through one of our houses. Even the pauses between photographs felt intentional.',
  },
  {
    name: 'Leon Hart',
    role: 'Co-founder',
    project: 'phase',
    quote:
      'We brought a working pair of headphones and a box of references. We left with an identity our own team could use, right down to the smallest mark on the dial.',
  },
  {
    name: 'Iris Bennett',
    role: 'Product lead',
    project: 'orbit',
    quote:
      'The most useful thing was seeing a rough version so early. We could give it to people, watch where they hesitated and make changes while they were still inexpensive.',
  },
  {
    name: 'Jules Martin',
    role: 'Founder',
    project: 'still',
    quote:
      'Our customers had been asking the same questions about layering products for years. The new shop answers them with a single, beautifully arranged sequence.',
  },
  {
    name: 'Aiden Park',
    role: 'Editor',
    project: 'offprint',
    quote:
      'Every spread has its own character, yet nothing feels out of place. We have already set the next issue using the same beautifully simple grid.',
  },
  {
    name: 'Nina Ellis',
    role: 'Publisher',
    project: 'northline',
    quote:
      'I opened our first story on a train in the Highlands. The photographs came through, the words stayed put and I could finally read the whole thing on my phone.',
  },
];
