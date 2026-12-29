import type { ImageKey } from './images';

export type Project = {
  slug: string;
  title: string;
  category: string;
  client: string;
  year: number;
  duration: string;
  services: string[];
  tools: string[];
  images: ImageKey[];
  featured?: boolean;
  summary: string;
  overview: string;
  challenge: string;
  discovery: string;
  strategy: string;
  process: string;
  solution: string;
  outcome: string;
};

// Fictional commissions. The first image is the cover throughout the site.
export const projects: Project[] = [
  {
    slug: 'forma',
    title: 'Forma',
    category: 'Website Design',
    client: 'Forma Architects',
    year: 2026,
    duration: '12 weeks',
    featured: true,
    services: ['Art direction', 'Website design', 'Web development'],
    tools: ['Figma', 'React', 'GSAP'],
    images: ['forma', 'forma-house', 'forma-card', 'forma-room'],
    summary: 'An online home for an architecture practice working between concrete and landscape.',
    overview:
      'Forma is a small architectural practice in Kyoto. Its directors wanted the experience of exploring a building to survive the journey from a site visit to a phone screen.',
    challenge:
      'The studio had eight years of photography but a website built for its first three houses. All images carried the same weight. Precise plans sat next to atmosphere shots, and potential clients struggled to see how a house actually felt to live in.',
    discovery:
      'I shadowed a project architect on a walk through a finished house. She paused at thresholds, drew attention to changes in light, and left the plans until the end. Later, in interviews with clients, the same moments came up again. Those pauses became the basis for our page structure.',
    strategy:
      'We treated each project like a short walk. A distant view places the building in the landscape, a detail marks the entrance, and a wider photograph brings the reader inside. Technical information is always one deliberate step away.',
    process:
      'Using a wall of contact sheets, I sequenced three very different projects before designing any screens. We translated the sequences into five responsive modules and prototyped their rhythm in the browser. Testing on small screens led us to give portrait photography its own uninterrupted space.',
    solution:
      'A quiet index opens into immersive, image-led essays. A compact project ledger makes area, materials and collaborators easy to find without interrupting the visit. The same typographic scale runs through the practice stationery and digital archive.',
    outcome:
      'The practice published 26 projects in the new format. In a follow-up usability session, nine of ten participants could find the architect, area and completion year of a house without prompting.',
  },
  {
    slug: 'phase',
    title: 'Phase',
    category: 'Branding',
    client: 'Phase Audio',
    year: 2026,
    duration: '9 weeks',
    featured: true,
    services: ['Brand identity', 'Packaging', 'Campaign direction'],
    tools: ['Illustrator', 'Photoshop', 'Blender'],
    images: ['phase', 'phase-model', 'phase-box', 'phase-dial'],
    summary: 'A high-volume identity for an independent maker of precision headphones.',
    overview:
      'Phase builds headphones with a tactile control dial and a sound tuned for long listening. The founders needed a first visual identity, from the tiny mark on the ear cup to the launch campaign.',
    challenge:
      'In a row of black headphones on a shelf, even a distinct silhouette gets lost. We needed a visual cue that would work at a distance and a character that felt at home in both a listening room and a record shop.',
    discovery:
      'We photographed the product in use and asked listeners to describe the first thirty seconds of putting it on. Almost everyone mentioned the dial. The tiny moment of turning it, and the change in sound that followed, was more memorable than a list of features.',
    strategy:
      'A striped disc suggests a waveform rotating in and out of phase. An unapologetic orange borrowed from the physical control dial carries across surfaces, while intimate monochrome portraits capture the concentration of listening.',
    process:
      'I cut the mark in vinyl at six sizes, tested it on prototypes and simplified the finest lines until they held up on the curved casing. Full-scale box dummies went into a record store to check the contrast and legibility of the wordmark from across the room.',
    solution:
      'The launch kit pairs a tightly spaced wordmark with the striped disc, a single spot colour, packaging dielines and a photographic treatment. Modular layouts move between a shop window, a square album tile and a narrow mobile product page.',
    outcome:
      'One system replaced three separate print specifications. The internal team produced the next two colourway campaigns directly from the launch kit, without commissioning new layouts.',
  },
  {
    slug: 'orbit',
    title: 'Orbit',
    category: 'Mobile App Design',
    client: 'Orbit Financial',
    year: 2025,
    duration: '16 weeks',
    featured: true,
    services: ['User research', 'UI/UX design', 'Design system'],
    tools: ['Figma', 'ProtoPie', 'Notion'],
    images: ['orbit', 'orbit-card', 'orbit-symbol', 'orbit-logo'],
    summary: 'A mobile banking experience built around everyday spending decisions.',
    overview:
      'For Orbit, I worked alongside a product lead and two engineers to design an account for people with irregular income. Our starting point was a deceptively simple question: how much is safe to spend today?',
    challenge:
      'The current balance looked definitive, yet it ignored rent due next week and invoices still waiting to clear. Users were doing their own calculations in separate notes and switching between four screens to make a decision.',
    discovery:
      'A seven-day diary study followed twelve people through the end of a month. We mapped moments of uncertainty rather than transactions. Most occurred just before making a purchase, when speed and a clear explanation mattered most.',
    strategy:
      'Lead with one useful amount. Put the calculation next to it, keep pending money visually separate and let people decide which recurring costs to reserve. Every chart should have an equally useful text alternative.',
    process:
      'We tested three levels of information density using a working prototype with sample account histories. The most useful change was a plain-language breakdown beneath the balance. A shared token library helped us check every component in high contrast and at enlarged text sizes.',
    solution:
      'Orbit opens on a compact account summary with a spendable amount, a time-based chart and a transparent ledger of reserved costs. A connected set of payment, notification and empty states carries the same vocabulary through the product.',
    outcome:
      'In the final prototype test, the median time to explain a balance fell from 41 to 16 seconds. The handover included 48 documented components and accessibility notes for each interaction.',
  },
  {
    slug: 'still',
    title: 'Still Skin',
    category: 'E-commerce',
    client: 'Still Laboratories',
    year: 2025,
    duration: '10 weeks',
    featured: true,
    services: ['E-commerce design', 'Photography direction', 'Frontend development'],
    tools: ['Figma', 'Lightroom', 'React'],
    images: ['still', 'still-model', 'still-water', 'still-tube'],
    summary: 'A tactile digital storefront for a pared-back skincare collection.',
    overview:
      'Still makes six products designed to work together. The brief was to build a small, considered shop where a first-time customer could assemble a routine and a returning one could get straight to a refill.',
    challenge:
      'The old product pages read like ingredients manuals. Shoppers could compare percentages but had no way to judge texture, how much to apply or where a product belonged in a morning routine.',
    discovery:
      'I grouped customer questions by the decision they were trying to make. More than half concerned combinations of products. We also ran a tabletop exercise: people ordered six unlabelled samples by texture and instinctively described them in terms of time of day.',
    strategy:
      'Build the shop around a sequence of use. Give each formula a sensory photograph, one practical application instruction and a position in a routine. Keep the complete ingredient list accessible at the same point on every page.',
    process:
      'We planned the shoot alongside wireframes, pairing each detail of skin, water or glass with a specific question. In the browser I tested a sticky purchase action, short comparison notes and a basket that could be edited without leaving a product.',
    solution:
      'A modular storefront moves from touch and texture to the details of each formula. Visitors can build a morning or evening set, see the order of application and remove a step without losing their choices.',
    outcome:
      'Eight of nine participants assembled a compatible routine on their first attempt. The photography guide and page templates were reused for a second collection without adding a new layout.',
  },
  {
    slug: 'rush',
    title: 'Rush Athletics',
    category: 'Creative Direction',
    client: 'Rush Athletics',
    year: 2025,
    duration: '6 weeks',
    services: ['Campaign concept', 'Art direction', 'Photography'],
    tools: ['Capture One', 'Photoshop'],
    images: ['rush', 'rush-track'],
    summary: 'A running campaign drawn from the split second before full speed.',
    overview:
      'A small performance label wanted a launch campaign rooted in the daily experience of training, from the stillness of waiting on the track to the blur of acceleration.',
    challenge:
      'Stock sports imagery made the brand look like every competitor. Our entire shoot had to fit into a single morning at a local track.',
    discovery:
      'At early practices I recorded the contrast between the geometry of an empty lane and the irregular rhythms of bodies moving across it.',
    strategy:
      'Pair distant, almost abstract views of the track with close portraits made at slow shutter speeds. The vivid colour of the running surface would connect the two scales.',
    process:
      'We rehearsed the route with three local runners, tested panning speeds and marked a set of repeatable camera positions before sunrise.',
    solution:
      'The campaign combines a hero motion portrait, overhead studies and a flexible crop guide for outdoor and mobile placements.',
    outcome:
      'The single shoot delivered 18 final campaign assets across six placements, including an uninterrupted three-panel station takeover.',
  },
  {
    slug: 'offprint',
    title: 'Offprint',
    category: 'Graphic Design',
    client: 'Offprint Editions',
    year: 2025,
    duration: '8 weeks',
    services: ['Editorial design', 'Typography', 'Print production'],
    tools: ['InDesign', 'Illustrator'],
    images: ['offprint', 'offprint-spread'],
    summary: 'An independent arts journal with a masthead that sets the pace.',
    overview:
      'I designed the first issue of a print journal bringing photographers and writers into conversation, as well as a set of rules for the issues that would follow.',
    challenge:
      'The editors needed to accommodate both long interviews and wordless essays on a modest two-ink print budget.',
    discovery:
      'Working with folded paper dummies revealed how strongly a photograph on the reverse side affected reading through thin stock.',
    strategy:
      'Use scale, texture and the turn of a page as the main editorial tools. Alternate dense reading with deliberately quiet sequences.',
    process:
      'Six baseline grids became two after we read printed proofs in daylight. The cover masthead was redrawn to fit the final trim.',
    solution:
      'A 128-page publication on warm uncoated paper, with a compact production manual and paragraph styles for future contributors.',
    outcome:
      'The editors prepared the second issue independently using the master pages and reduced the number of proof rounds from four to two.',
  },
  {
    slug: 'northline',
    title: 'Northline',
    category: 'Web Development',
    client: 'Northline Press',
    year: 2024,
    duration: '11 weeks',
    services: ['Frontend development', 'Interaction design', 'Performance'],
    tools: ['React', 'TypeScript', 'CSS'],
    images: ['northline', 'northline-gear'],
    summary: 'A fast, immersive reading experience for field notes from the north.',
    overview:
      'Northline publishes illustrated dispatches from long walks. I partnered with their editorial designer to turn a collection of print layouts into a lightweight publication for the web.',
    challenge:
      'The original prototype downloaded every high-resolution landscape at once, making it inaccessible on the connections people actually used in the field.',
    discovery:
      'Testing on older phones showed that image decoding, not the article text, accounted for most of the wait and nearly all of the layout jumps.',
    strategy:
      'Make the reading column independent of the photography. Reserve space for each image and let the browser request a size suited to the device.',
    process:
      'I built three article templates and tested their first render with images disabled, reduced motion enabled and network speed constrained.',
    solution:
      'A small set of responsive narrative blocks supports full-width landscapes, marginal route notes and deep links into longer chapters.',
    outcome:
      'The initial mobile image payload fell from 8.1 MB to 720 KB on the pilot article, while retaining the full landscape on large screens.',
  },
  {
    slug: 'ply',
    title: 'Ply Objects',
    category: 'E-commerce',
    client: 'Ply Objects',
    year: 2024,
    duration: '7 weeks',
    services: ['Store design', 'Product configuration', 'Prototyping'],
    tools: ['Figma', 'Framer'],
    images: ['ply', 'ply-detail'],
    summary: 'A furniture catalogue that puts material and scale within reach.',
    overview:
      'A family workshop producing made-to-order bentwood furniture needed a catalogue that explained the choices behind each piece.',
    challenge:
      'Wood finish, frame, height and lead time were scattered across separate PDFs, making a custom order hard to check.',
    discovery:
      'We reviewed order amendments and saw how often buyers confused seat height with the full height of the chair.',
    strategy:
      'Illustrate the measurements at the point of choice and keep the chosen finish visible alongside the current lead time.',
    process:
      'I photographed material samples at the same scale, built an annotated silhouette and tested a single-column ordering flow with trade buyers.',
    solution:
      'Each piece has a tactile image gallery and a concise configuration summary that can be shared with the workshop.',
    outcome:
      'In a trial with five interior designers, all five produced a complete specification without consulting a second document.',
  },
  {
    slug: 'intervals',
    title: 'Intervals',
    category: 'Photography',
    client: 'Interval Gallery',
    year: 2024,
    duration: '4 weeks',
    services: ['Architectural photography', 'Sequencing', 'Fine art printing'],
    tools: ['Lightroom', 'Capture One'],
    images: ['intervals', 'intervals-stairs'],
    summary: 'A photographic essay on the spaces between concrete forms.',
    overview:
      'For a small exhibition on civic buildings, I spent a month looking for the places where a heavy structure appears almost weightless.',
    challenge:
      'The most familiar views of these buildings said very little about the physical experience of moving through them.',
    discovery:
      'Repeated visits at different times of day revealed a short window when shadows separated one surface from the next.',
    strategy:
      'Exclude the horizon and follow a single line of light, letting the negative space become as important as the building.',
    process:
      'I made a timed exposure map, shot fixed viewpoints and pinned small monochrome proofs in pairs to test how the eye moved between them.',
    solution:
      'Twelve silver-toned photographs form six diptychs, installed with a pause between each pair and accompanied by a small folded guide.',
    outcome:
      'The gallery adapted the six pairs into a travelling exhibition that fit both its main room and a much narrower project space.',
  },
  {
    slug: 'strata',
    title: 'Strata',
    category: 'Digital Products',
    client: 'Strata Supply',
    year: 2024,
    duration: '5 weeks',
    services: ['3D design', 'Product design', 'Documentation'],
    tools: ['Blender', 'Cinema 4D', 'Figma'],
    images: ['strata', 'strata-detail'],
    summary: 'A library of sculptural glass objects for digital image makers.',
    overview:
      'Strata began as a lighting experiment and grew into a digital collection of editable glass studies for graphic designers.',
    challenge:
      'A finished render looks beautiful in isolation but often fails when a designer needs space for type or a specific crop.',
    discovery:
      'Five designers tested the first objects. Most rotated the lights before moving the camera, searching for a quieter edge against which to place text.',
    strategy:
      'Package the lighting as part of the object. Offer ready-to-use transparent images alongside the working files.',
    process:
      'I built a modular stack, checked refraction against light and dark backgrounds and catalogued the results by silhouette rather than colour.',
    solution:
      'A collection of 24 editable scenes with alternate lighting rigs, layered exports and a visual index.',
    outcome:
      'The beta group produced print, web and motion studies from the same set of files, with no missing texture dependencies.',
  },
  {
    slug: 'sona',
    title: 'Sona',
    category: 'UI/UX Design',
    client: 'Sona Radio',
    year: 2023,
    duration: '9 weeks',
    services: ['Interaction design', 'UI/UX design', 'User testing'],
    tools: ['Figma', 'Principle'],
    images: ['sona', 'sona-disc'],
    summary: 'A quieter mobile listening interface for independent radio.',
    overview:
      'An independent radio station wanted to make years of recorded sets discoverable without interrupting the live broadcast.',
    challenge:
      'Opening the archive stopped the stream. Listeners were reluctant to explore because getting back to a live show was unpredictable.',
    discovery:
      'Short listening diaries showed that people often explored track lists with one hand while travelling.',
    strategy:
      'Give playback a permanent location, separate preview from play and put the most important actions within reach of a thumb.',
    process:
      'I tested a persistent mini-player with commuters and translated its states into a component map for engineering.',
    solution:
      'A continuous player connects the live station, programme archive and saved sets, with a clear path back to the live edge.',
    outcome:
      'All seven final test participants found a past show and returned to the live broadcast without an accidental interruption.',
  },
  {
    slug: 'after-hours',
    title: 'After Hours',
    category: 'Branding',
    client: 'After Hours Festival',
    year: 2023,
    duration: '6 weeks',
    services: ['Visual identity', 'Poster series', 'Wayfinding'],
    tools: ['Illustrator', 'After Effects'],
    images: ['after-hours', 'after-hours-club'],
    summary: 'A kinetic visual language for a citywide electronic music festival.',
    overview:
      'A late-night programme across four venues needed one recognisable signal in the street, on a phone and inside a dark room.',
    challenge:
      'Lineups changed almost until doors opened. A complex composition would have broken each time a name moved.',
    discovery:
      'A walk between venues at night showed which surfaces were lit and how little time a passerby had to read a poster.',
    strategy:
      'Use one fluorescent ink, a fixed typographic silhouette and a family of optical patterns that identify individual stages.',
    process:
      'I tested posters under streetlights, set type with the longest artist names and built motion loops from the same geometry.',
    solution:
      'A high-contrast street campaign, venue signs and animated lineups share the same four pattern families.',
    outcome:
      'The organisers updated 32 venue graphics in one evening after a late programme change, without rebuilding any artwork.',
  },
];

export const initialFeatured = projects.filter((p) => p.featured).map((p) => p.slug);

// The homepage and its reel always use the same project sequence.
export function selectedProjects(featured: string[]) {
  const entries = featured.flatMap((slug) => projects.filter((p) => p.slug === slug));
  return entries.length ? entries.slice(0, 6) : projects.slice(0, 4);
}
export const categories = Array.from(new Set(projects.map((p) => p.category))).sort();
