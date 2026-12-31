// The stories. The words come from the stories' own files; the film says how each one is acted out.
// A story can have more than one setting: the cover asks "Where are you?", and each setting in `alts` is a full story of its own.
import typhoon from '../stories/story-typhoon.js';
import typhoonSchool from '../stories/story-typhoon-school.js';
import flood from '../stories/story-flood.js';
import quake from '../stories/story-quake.js';
import quakeHome from '../stories/story-quake-home.js';
import fire from '../stories/story-fire.js';
import fireSchool from '../stories/story-fire-school.js';
import lockdown from '../stories/story-lockdown.js';
import quakeSea from '../stories/story-quake-sea.js';
import typhoonSea from '../stories/story-typhoon-sea.js';
import landslide from '../stories/story-landslide.js';
import kulog from './film-kulog.js';
import kulogSchool from './film-kulog-school.js';
import agos from './film-agos.js';
import shake from './film-shake.js';
import shakeHome from './film-shake-home.js';
import smoke from './film-smoke.js';
import smokeSchool from './film-smoke-school.js';
import quiet from './film-quiet.js';
import shakeSea from './film-shake-sea.js';
import kulogSea from './film-kulog-sea.js';
import hillFilm from './film-hill.js';
// the settings, worded once for every story, in the order of the buttons
export const PLACES = { home: 'At home', school: 'At school', sea: 'By the sea' };
const more = (...a) => (typeof SCHOOL === 'undefined' || SCHOOL ? a : []);
export const LIST = [
  {
    id: 'typhoon',
    story: typhoon,
    film: kulog,
    name: 'Bagyong Kulog',
    hazard: 'Typhoon',
    icon: 'cyclone',
    c: '#5a54c9',
    c2: '#37329a',
    short: 'A typhoon is heading to your town. Help your family get ready before it arrives.',
    where: PLACES.home,
    alts: more(
      {
        id: 'typhoon-school',
        story: typhoonSchool,
        film: kulogSchool,
        where: PLACES.school,
        short: 'The typhoon comes on a school day. Stay safe with your class until your family arrives.',
      },
      {
        id: 'typhoon-sea',
        story: typhoonSea,
        film: kulogSea,
        where: PLACES.sea,
        short: 'Your house is right beside the sea. The typhoon can push the water onto the land!',
      },
    ),
  },
  {
    id: 'flood',
    story: flood,
    film: agos,
    name: 'Bagyong Agos',
    hazard: 'Flood',
    icon: 'wave',
    c: '#0f8fa6',
    c2: '#086273',
    short: 'Days of heavy rain, and your house is near a creek. See what happens when the water rises.',
  },
  {
    id: 'quake',
    story: quake,
    film: shake,
    name: 'The Big Shake',
    hazard: 'Earthquake',
    icon: 'crack',
    c: '#c4661a',
    c2: '#8a4109',
    short: 'It’s a normal Monday at school, until the ground starts to shake.',
    where: PLACES.school,
    alts: more(
      {
        id: 'quake-home',
        story: quakeHome,
        film: shakeHome,
        where: PLACES.home,
        short: 'It’s a quiet Saturday at home, until the whole house starts to shake at dinner.',
      },
      {
        id: 'quake-sea',
        story: quakeSea,
        film: shakeSea,
        where: PLACES.sea,
        short: 'The ground shakes hard. Then the sea pulls far back. What does it mean?',
      },
    ),
  },
  ...more({
    id: 'landslide',
    story: landslide,
    film: hillFilm,
    name: 'The Moving Hill',
    hazard: 'Landslide',
    icon: 'hill',
    c: '#5b8a2c',
    c2: '#38591a',
    short: 'It has been raining for days, and your house is at the foot of a hill. Look for the signs!',
  }),
  {
    id: 'fire',
    story: fire,
    film: smoke,
    name: 'Smoke at Night',
    hazard: 'Fire',
    icon: 'flame',
    c: '#e0432b',
    c2: '#9c2413',
    short: 'It’s a quiet Friday night at home, until the smoke alarm starts beeping.',
    where: PLACES.home,
    alts: more({
      id: 'fire-school',
      story: fireSchool,
      film: smokeSchool,
      name: 'Smoke at School',
      where: PLACES.school,
      short: 'It’s a busy Wednesday at school, until smoke comes from under a door.',
    }),
  },
  {
    id: 'lockdown',
    story: lockdown,
    film: quiet,
    name: 'Lockdown at School',
    hazard: 'Lockdown',
    icon: 'door',
    c: '#5b6f94',
    c2: '#36466a',
    grown: true,
    short: 'The principal calls a lockdown. Listen to your teacher and stay safe together.',
  },
];
// a setting takes its name, colors and medal from the story it belongs to
for (const t of LIST)
  for (const a of t.alts ?? []) {
    a.base = t;
    for (const k of ['name', 'hazard', 'icon', 'c', 'c2', 'grown']) a[k] ??= t[k];
  }
export const ASK = 'Where are you?';
const ORDER = Object.values(PLACES);
export const settingsOf = (t) =>
  [t.base ?? t, ...((t.base ?? t).alts ?? [])].sort((a, b) => ORDER.indexOf(a.where) - ORDER.indexOf(b.where)); // home comes first on every cover, then the school, then the sea
export const ALL = LIST.flatMap(settingsOf);
export const byId = (id) => ALL.find((t) => t.id === id);
