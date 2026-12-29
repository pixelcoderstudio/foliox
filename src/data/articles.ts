import type { ImageKey } from './images';

type Section = { heading: string; paragraphs: string[] };
export type Article = {
  slug: string;
  title: string;
  category: string;
  published: string;
  images: [ImageKey, ImageKey, ImageKey];
  intro: string;
  quote: string;
  sections: Section[];
};

export const articles: Article[] = [
  {
    slug: 'away-from-the-screen',
    title: 'Looking for ideas away from the screen',
    category: 'Inspiration',
    published: '2026-04-16',
    images: ['type', 'sculpture', 'intervals-stairs'],
    intro:
      'When every reference comes from a browser, the work starts to look like a browser. A morning in a bookshop gave me a different way to think about a website.',
    quote: 'Collect a decision you can describe, rather than a surface you can copy.',
    sections: [
      {
        heading: 'A very small field trip',
        paragraphs: [
          'One wet Thursday I took a print brief and a stalled website project to a second-hand bookshop. The site needed a way to bring forty very different projects into the same room. I had spent two days moving identical thumbnails around a grid.',
          'On a low shelf I found a run of Japanese design annuals. Every cover was different. The only thing their designers had agreed on was the location of the year, printed very small and always in the same corner. From three steps back it was easy to recognise the family.',
          'I wrote down a sentence: give the eye one fixed point. That turned out to be more useful than another folder of screenshots.',
        ],
      },
      {
        heading: 'Translate the behaviour',
        paragraphs: [
          'A reference becomes interesting when it crosses materials. In a gallery, a folded red sculpture seemed to change colour as I walked around it. The useful observation was that a person could change the experience by changing their position.',
          'Back at the studio, I tried an index in which the project number stayed still while the image and title changed with the selection. The interface had nothing in common with the sculpture visually. It did share that small invitation to move.',
        ],
      },
      {
        heading: 'Try a three-line notebook',
        paragraphs: [
          'For a week, make one entry a day. Name the thing you saw. Write down what it made you do. Then name a decision in your current project that might benefit from the same behaviour.',
          'A train timetable might suggest how to line up awkward numbers. A staircase might show you how a repeated form can reveal a destination gradually. The third line is the important one. It asks you to do a little design work before you open the file.',
        ],
      },
    ],
  },
  {
    slug: 'quiet-interface',
    title: 'What makes an interface feel quiet?',
    category: 'Design',
    published: '2026-03-22',
    images: ['orbit-symbol', 'orbit', 'sketch'],
    intro:
      'A quiet interface can contain a surprising amount of information. Its real trick is knowing which decisions belong together and which can wait.',
    quote: 'Clarity is a property of the sequence, as much as it is a property of the screen.',
    sections: [
      {
        heading: 'Start with the moment before',
        paragraphs: [
          'Imagine opening a banking app at a station ticket machine. You want to check that a purchase will clear. You are holding a bag, the queue is moving and the phone is in your other hand.',
          "Now look at the same screen from a kitchen table on Sunday morning. You might want a breakdown of last month's travel costs. Both are reasonable requests, but they do not need equal visual weight on arrival.",
          'Before opening a design file I write these moments down. A physical setting often explains why an otherwise logical flow feels difficult.',
        ],
      },
      {
        heading: 'Give the detail an address',
        paragraphs: [
          'Making the balance larger was the easy part. The difficult part was making the calculation behind it easy to inspect. Hiding it behind an unfamiliar symbol only replaced visual noise with uncertainty.',
          'We added a small text action directly below the number. The expanded view used the same terms and the same order as the summary, so a person could see exactly what had changed. We checked it with a keyboard, a screen reader and large system text.',
        ],
      },
      {
        heading: 'Test the way back',
        paragraphs: [
          'Most prototypes describe a confident journey from the start to a successful end. Try the more common version. Open the wrong detail, change your mind, move backwards and interrupt the task halfway through.',
          'Does the original screen remember where you were? Does focus return to the control that opened the detail? A dependable way back does more for a sense of ease than another ten pixels of space.',
        ],
      },
    ],
  },
  {
    slug: 'web-rhythm',
    title: 'A better rhythm for the modern web',
    category: 'Design',
    published: '2026-02-09',
    images: ['intervals', 'forma-house', 'forma-room'],
    intro:
      'The distance between two elements can say as much as either element alone. Here is a practical way to design the changing pace of a long page.',
    quote: 'Whitespace works hardest when it tells a reader where one thought ends and the next begins.',
    sections: [
      {
        heading: 'Read the page at a distance',
        paragraphs: [
          'Zoom out until the text becomes texture. What remains is a score of dark areas, quiet pauses and changes in scale. If every section has the same height, image and amount of copy, the reader can predict the whole page after the second scroll.',
          'Prediction is useful in a set of instructions. In a photographic essay it can flatten the very differences the photographer worked to capture. The right tempo depends on what someone came to do.',
        ],
      },
      {
        heading: 'Choose three distances',
        paragraphs: [
          'I begin with a small distance between a title and its caption, a medium distance between parts of one idea and a long pause between separate ideas. The actual values come from the type size. At a body size of eighteen pixels, twelve, thirty-six and ninety-six are a useful first draft.',
          'On a recent architecture project we used the shortest gap to pair plans with photographs. A much larger interval signalled the move from outside to inside. No heading was needed to explain the change.',
        ],
      },
      {
        heading: 'Rehearse on a phone',
        paragraphs: [
          'A pause that works across a monitor can fill most of a phone. I take an actual device and read the page with my thumb, watching for the places where I scroll twice to reach a sentence or lose the relationship between a picture and its caption.',
          'Adjust the intervals before changing the composition. Often the design is already there. It simply needs a different pace.',
        ],
      },
    ],
  },
  {
    slug: 'resilient-components',
    title: 'Build the awkward state first',
    category: 'Development',
    published: '2026-01-18',
    images: ['workspace', 'sketch', 'sona'],
    intro:
      'A component can look finished long before it is ready to use. I now start frontend development with the examples that are most likely to break the layout.',
    quote: 'A component is a small agreement about what happens when the content changes.',
    sections: [
      {
        heading: 'Give the layout a difficult job',
        paragraphs: [
          'A short English title, a perfectly cropped photograph and a single category make almost any listing look convincing. Replace the title with the full name of a touring exhibition and the structure begins to reveal itself.',
          'My first test set includes a very long label, an empty description, an unbroken URL and a portrait image in a landscape slot. I keep these examples next to the ordinary ones so that a later edit cannot quietly undo the work.',
        ],
      },
      {
        heading: 'Let the browser do the sizing',
        paragraphs: [
          'In a row with a thumbnail, title and action, the text column should usually absorb the change in width. A grid with a flexible middle track and a minimum of zero lets the text wrap before it pushes the action off screen.',
          'I avoid heights that assume two lines. A minimum size can establish a rhythm, but the component should be able to grow when the user increases text size. For images I choose a consistent aspect ratio and set the focal point separately.',
        ],
      },
      {
        heading: 'Include a person in the test',
        paragraphs: [
          'Try moving through the component with Tab and Shift-Tab. Open its menu, dismiss it with Escape and check where the next keystroke goes. Then zoom the browser to two hundred percent and do it again.',
          'The point of these small rehearsals is to catch the places where the visual design and the interaction disagree. Fixing that disagreement is easier when the component is still on its own.',
        ],
      },
    ],
  },
  {
    slug: 'first-critique',
    title: 'A useful first critique',
    category: 'Process',
    published: '2025-12-07',
    images: ['sketch', 'offprint', 'workspace'],
    intro:
      'Showing work early is easier when everyone knows what kind of feedback is useful. My first review starts with a question and ends with a decision.',
    quote: 'A review is most useful when the next version of the work is easy to imagine.',
    sections: [
      {
        heading: 'Name the open question',
        paragraphs: [
          'At the top of the meeting notes I write a single question. For a recent publication it was: should readers enter through the photographer or the subject? Both directions were plausible and each would change the structure of the issue.',
          'I send that sentence with the brief the day before. It gives people who prefer time to think a fair chance to participate, and it stops the review becoming a tour of every decision in the file.',
        ],
      },
      {
        heading: 'Match the finish to the question',
        paragraphs: [
          'If we are discussing structure, two plain paper sequences are often enough. For an interaction, a slightly rough prototype is more revealing than a perfectly aligned screenshot.',
          'I let everyone look quietly for a minute before explaining anything. The first detail someone notices is valuable information. A long introduction can make the intended reading seem much more obvious than it really is.',
        ],
      },
      {
        heading: 'Write the decision together',
        paragraphs: [
          'The last five minutes belong to a short note: what we learned, what we will change and what still needs evidence. I read it back before we close the call.',
          'A week later, that note is the first slide in the next review. It turns a string of opinions into a creative workflow with a memory and gives us permission to leave settled questions alone.',
        ],
      },
    ],
  },
  {
    slug: 'type-in-context',
    title: 'Choosing type in context',
    category: 'Typography',
    published: '2025-11-14',
    images: ['offprint-spread', 'type', 'forma-card'],
    intro:
      'A specimen is designed to make a typeface sing. The more revealing test is what happens when it has to set a real name, an awkward date and a paragraph of ordinary prose.',
    quote: 'Choose a typeface with the words it will have to carry.',
    sections: [
      {
        heading: 'Make a tiny specimen of your own',
        paragraphs: [
          'I copy six pieces of text out of the brief: the name, the longest heading, a sentence of body copy, a caption, a number and a word with an accent. These go into a plain black-and-white document with no imagery to help them.',
          'The name reveals the personality of the capitals. A long title shows how efficiently the face uses space. A short caption tells me what remains of that personality when it is only a few pixels high.',
        ],
      },
      {
        heading: 'Compare texture, not point size',
        paragraphs: [
          'Two faces at sixteen pixels can feel a size apart. I adjust them until the lowercase letters occupy roughly the same apparent height, then read a paragraph aloud. If I keep returning to the wrong line, the measure or leading needs attention.',
          'For prices, dates and tables I check the figures separately. A set of tabular numerals can make a column much easier to scan without changing the surrounding type.',
        ],
      },
      {
        heading: 'Check the working conditions',
        paragraphs: [
          'On screen, I check a lower-density display and a phone in bright light. In print, I ask for a proof on the chosen stock. Fine joins may close on rough paper while an elegant light weight can disappear on an older display.',
          'Finally I check the licence, language coverage and available file formats. The best type system is one the whole team can actually use.',
        ],
      },
    ],
  },
  {
    slug: 'editing-a-portfolio',
    title: 'Editing a portfolio down to what matters',
    category: 'Process',
    published: '2025-10-23',
    images: ['forma-card', 'offprint-spread', 'rush-track'],
    intro:
      'A portfolio is a selection with an argument behind it. I use a small editing exercise to decide what belongs, what needs a better explanation and what can stay in the archive.',
    quote: 'Every project you include makes a small promise about the next project you want.',
    sections: [
      {
        heading: 'Start with the next brief',
        paragraphs: [
          'Write the kind of email you would be happy to receive on Monday. Include a problem, a scale and the people you would like to work with. That email gives you a much better editing criterion than the age or prestige of a project.',
          'For each possible case study, finish the sentence: this shows I can. If three projects finish the sentence in exactly the same way, choose the one where you can explain the decision most clearly.',
        ],
      },
      {
        heading: 'Show a turning point',
        paragraphs: [
          'A gallery of finished images can tell me what you like. One well-chosen intermediate version can tell me how you think. Show the layout before a usability test, the rejected cover or the sketch that made the system simpler.',
          'Explain what changed and why. Name your collaborators and say which part of the work was yours. Specific credit gives the reader a more accurate picture of the role you could play on their team.',
        ],
      },
      {
        heading: 'Read it in ninety seconds',
        paragraphs: [
          'Give a friend a minute and a half with the portfolio, then close it. Ask which project they remember, what they think you did and what they might hire you for.',
          'Compare the answers with that Monday email. If they disagree, change the order or the opening lines before adding more work. You may already have all the evidence you need.',
        ],
      },
    ],
  },
  {
    slug: 'creative-constraint',
    title: 'One material, twenty experiments',
    category: 'Inspiration',
    published: '2025-09-05',
    images: ['strata-detail', 'strata', 'still-water'],
    intro:
      'A weekend spent rendering the same piece of glass changed how I approach digital creativity. The useful part was having fewer things to decide.',
    quote: 'Repetition makes small differences visible. Small differences are often where an idea begins.',
    sections: [
      {
        heading: 'Set a narrow rule',
        paragraphs: [
          'The rule was simple. One glass object, one camera and twenty images before Sunday evening. I could change the light, but the material and the camera had to stay where they were.',
          'For the first five frames I kept trying to make a polished product photograph. The results were competent and strangely interchangeable. Once I ran out of familiar lighting setups, the experiment finally started.',
        ],
      },
      {
        heading: 'Keep the mistakes in the room',
        paragraphs: [
          'In frame nine a light ended up inside the object. Half of the glass disappeared and a bright edge traced the path of a reflection that I had barely noticed before. I made four variations on that mistake.',
          'Saving every frame at the same size helped. Arranged on a contact sheet, the relationships were easier to see than they had been in the render window. The good images and the strange ones were often neighbours.',
        ],
      },
      {
        heading: 'Take a method back to work',
        paragraphs: [
          'I now use the same exercise when an identity project feels too open. Fix the words, typeface and colour. Make twelve layouts by changing only the scale. Then choose one and vary the spacing.',
          'You can do this with a phone camera, a pencil or a few lines of code. A small boundary gives you permission to play for a while without asking every result to become a finished piece.',
        ],
      },
    ],
  },
];

export const articleTopics = Array.from(new Set(articles.map((article) => article.category)));
export function readingTime(article: Article) {
  const words = [
    article.intro,
    article.quote,
    ...article.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
  ]
    .join(' ')
    .split(/\s+/);
  return `${Math.max(1, Math.ceil(words.length / 195))} min read`;
}
