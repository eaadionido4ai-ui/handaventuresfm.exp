// The checks this edition still needs. Each line says "Pending" until its review is really done.
// When a review is done, fill in `by` with the reviewer's name, position and office (with their OK to be named),
// `date` with the day it was done, and `version` with the version they checked.
export const VERSION = { n: 12.1, date: 'December 23, 2026' };
// The disclaimer (December 22, 2026). `full` is in About. `short` is what a child sees before a story and at every ending.
const STANDALONE = typeof SCHOOL === 'undefined' || SCHOOL; // always true here: tools/build.mjs sets SCHOOL
export const NOTICE = !STANDALONE
  ? null
  : {
      head: 'Please note',
      full: 'The practices taught in this game are basic and are not fully localized to every household and school. For real-time, harmonized plans and emergency response practices, please coordinate with your nearest local government unit (barangay, municipality or city). They also share information and run awareness campaigns about emergencies.',
      short:
        'These are basic safety tips. Every home and school is different, so ask your barangay, municipality or city about the plan in your area.',
    };
// Yoshilyn P. Fujitani checked the code of version 5, the installable game in the handaventuresfm repository. The fixes from that review are in this edition too, but the parts made after version 5 still need a review.
export const CODE = {
  who: 'Yoshilyn P. Fujitani',
  note: STANDALONE ? 'Version 5, the installable game. The newer parts of this game still need a code review.' : '',
};
export const CHECKS = [
  { name: 'Code review', what: 'How the game is built and how it runs', by: '', date: '', version: '' },
  {
    name: 'Security review',
    what: 'What the game keeps on the device, and that nothing leaves it',
    by: '',
    date: '',
    version: '',
  },
  {
    name: 'Content review',
    what: 'The safety tips and the words in all ' + (STANDALONE ? 'six stories, in every place' : 'five stories'),
    by: '',
    date: '',
    version: '',
  },
  ...(STANDALONE
    ? [
        {
          name: 'Language review',
          what: 'The Tagalog and Taglish words in the stories, tips and menus',
          by: '',
          date: '',
          version: '',
        },
      ]
    : []),
  {
    name: 'Ethics review',
    what: 'The study plan for testing the game with children',
    by: '',
    date: '',
    version: '',
    dated: true,
  },
  {
    name: 'Recommended ages',
    what: 'Made for about 7 to 12 years old, until a reviewer confirms the ages',
    by: '',
    date: '',
    version: '',
  },
];
