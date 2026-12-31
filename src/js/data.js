// Taken word for word from the Handaventures story engine: the go bag's items, the PAGASA signals and rainfall
// warnings, everyone's names, and the drawn faces, which the notebook uses.
export const ITEMS = [
  {
    id: 'flashlight',
    name: 'Flashlight',
    kind: 'good',
    note: 'Lights the way when the power goes out.',
    icon: '<path d="M7 16h14v8H7z"/><path d="M21 13l7-4v22l-7-4z"/><path d="M32 13l4-2M33 20h4M32 27l4 2"/>',
  },
  {
    id: 'candle',
    name: 'Candles',
    kind: 'bad',
    note: 'Candles can tip over and start a fire. A flashlight is safer.',
    icon: '<rect x="15" y="18" width="10" height="15" rx="1"/><path d="M20 18v-2"/><path d="M20 15c-3.5-3 0-8.5 0-8.5s3.5 5.5 0 8.5z"/><path d="M10 34h20"/>',
  },
  {
    id: 'water',
    name: 'Bottled water',
    kind: 'good',
    note: 'Clean water to drink if the tap stops working.',
    icon: '<path d="M17 5h6v4l3 4v21a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2V13l3-4z"/><path d="M14 19h12M14 27h12"/>',
  },
  {
    id: 'console',
    name: 'Game console',
    kind: 'bad',
    note: 'It’s heavy and needs charging. Save the space for things you need.',
    icon: '<rect x="4" y="12" width="32" height="17" rx="8.5"/><path d="M12 17.5v7M8.5 21h7"/><circle cx="26" cy="18.5" r="1.4"/><circle cx="29.5" cy="23" r="1.4"/>',
  },
  {
    id: 'firstaid',
    name: 'First aid kit',
    kind: 'good',
    note: 'For cleaning and covering small cuts and scrapes.',
    icon: '<rect x="6" y="12" width="28" height="21" rx="3"/><path d="M15 12V8.5h10V12"/><path d="M20 17v11M14.5 22.5h11"/>',
  },
  {
    id: 'toy',
    name: 'Small stuffed toy',
    kind: 'ok',
    note: 'A small comfort toy is okay. It can help you feel brave!',
    icon: '<circle cx="12.5" cy="13" r="4.5"/><circle cx="27.5" cy="13" r="4.5"/><circle class="fillp" cx="20" cy="22" r="11"/><circle cx="16.5" cy="20" r=".8"/><circle cx="23.5" cy="20" r=".8"/><path d="M17.5 26c1.6 1.4 3.4 1.4 5 0"/>',
  },
  {
    id: 'whistle',
    name: 'Whistle',
    kind: 'good',
    note: 'Blow it to call for help. It’s louder than shouting.',
    icon: '<path d="M15 15h20v7H23"/><circle class="fillp" cx="15" cy="23" r="8.5"/><circle cx="15" cy="23" r="2.5"/>',
  },
  {
    id: 'powerbank',
    name: 'Power bank',
    kind: 'good',
    note: 'Keeps a phone charged for news and calls.',
    icon: '<rect x="10" y="5" width="20" height="30" rx="4"/><path d="M21.5 11l-5.5 9.5h7L19 29"/>',
  },
  {
    id: 'papers',
    name: 'Papers in a plastic bag',
    kind: 'good',
    note: 'IDs and important papers stay dry in a sealed plastic bag.',
    icon: '<rect x="6" y="9" width="28" height="27" rx="3" stroke-dasharray="3 2.5"/><path d="M13 13h11l4 4v15H13z"/><path d="M16 21h9M16 25h9M16 29h6"/>',
  },
  {
    id: 'medicine',
    name: 'Medicine',
    kind: 'good',
    note: 'Lola’s medicine has to come with the family.',
    icon: '<rect x="12" y="13" width="16" height="21" rx="3"/><rect x="13.5" y="7" width="13" height="6" rx="1.5"/><path d="M20 19v10M15 24h10"/>',
  },
  {
    id: 'clothes',
    name: 'Dry clothes in plastic',
    kind: 'good',
    note: 'Dry clothes help you stay warm and healthy.',
    icon: '<path d="M14 7l-8 5 3 7 4-2v17h14V17l4 2 3-7-8-5c-1 3-3.5 4.5-6 4.5S15 10 14 7z"/>',
  },
];
export const DEFAULT_ITEMS = ['flashlight', 'candle', 'water', 'console', 'firstaid', 'toy', 'whistle', 'powerbank'];
export const itemById = (id) => ITEMS.find((i) => i.id === id);
export const SIG = {
  1: '39 to 61 km/h winds',
  2: '62 to 88 km/h winds',
  3: '89 to 117 km/h winds',
  4: '118 to 184 km/h winds',
  5: '185 km/h or stronger',
};
export const RAIN = {
  yellow: { c: '#F5C400', t: 'Yellow Warning', s: 'Flooding possible' },
  orange: { c: '#F28C28', t: 'Orange Warning', s: 'Flooding threatens' },
  red: { c: '#D93025', t: 'Red Warning', s: 'Serious flooding' },
};
export const NAMES = {
  you: 'You',
  mama: 'Mama',
  papa: 'Papa',
  lola: 'Lola',
  migo: 'Migo',
  tonton: 'Tonton',
  isay: 'Isay',
  kuya: 'Kuya Jojo',
  radio: 'Radio',
  teacher: 'Ma’am Joy',
  tanod: 'Tanod Ben',
  firefighter: 'Firefighter',
  police: 'Police officer',
  neighbor: 'Tita Bing',
  pa: 'Principal',
  door: 'Voice at the door',
};
export const MEDAL_ICON = {
  star: '<path d="M50 25l6.6 15.6 17 1.4-12.9 11.2 3.9 16.6L50 61l-14.6 8.8 3.9-16.6L26.4 42l17-1.4z" fill="#fff"/>',
  house: '<path d="M28 52L50 32l22 20v20H28z" fill="#fff"/><rect x="45" y="56" width="10" height="16" fill="COL"/>',
  umbrella:
    '<path d="M27 53a23 23 0 0 1 46 0z" fill="#fff"/><path d="M50 53v15a5 5 0 0 1-10 0" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>',
  cyclone:
    '<circle cx="50" cy="50" r="8" fill="none" stroke="#fff" stroke-width="5.5"/><path d="M50 42C50 29 61 24 72 27M50 58C50 71 39 76 28 73" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round"/>',
  wave: '<path d="M24 44 q6.5 -8 13 0 t13 0 t13 0 t13 0M24 58 q6.5 -8 13 0 t13 0 t13 0 t13 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
  crack:
    '<path d="M32 72 V38 L50 26 L68 38 V72Z" fill="#fff"/><path d="M51 31 l-5 11 7 9 -6 10 4 10" fill="none" stroke="COL" stroke-width="3.5" stroke-linejoin="round"/>',
  flame:
    '<path d="M50 24 C58 36 70 42 66 58 C63 70 54 74 50 74 C42 74 34 68 34 58 C34 48 42 44 44 36 C48 42 50 46 52 46 C54 38 52 30 50 24Z" fill="#fff"/>',
  hill: '<path d="M17 73 C30 70 35 33 47 27 C57 30 61 48 69 59 C74 66 79 71 84 73Z" fill="#fff"/><path d="M49 36 C55 45 57 57 67 70" fill="none" stroke="COL" stroke-width="4.5" stroke-linecap="round"/><circle cx="45" cy="56" r="4.2" fill="COL"/><circle cx="53" cy="65" r="3.4" fill="COL"/><circle cx="41" cy="67" r="2.8" fill="COL"/>',
  door: '<rect x="35" y="25" width="30" height="50" rx="2" fill="#fff"/><circle cx="58" cy="52" r="3.2" fill="COL"/>',
  unknown:
    '<text x="50" y="66" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" font-family="Bowlby One, sans-serif">?</text>',
};
const HAIR = '#1F1A17';
export const LOOKS = {
  youGirl: {
    bg: '#FFD36B',
    skin: '#D7A178',
    shirt: '#E4473A',
    kid: true,
    back: `<circle cx="15.5" cy="21" r="6.2" fill="${HAIR}"/><circle cx="48.5" cy="21" r="6.2" fill="${HAIR}"/><rect x="19" y="18.5" width="3.2" height="5" rx="1.2" fill="#2E6FD0"/><rect x="41.8" y="18.5" width="3.2" height="5" rx="1.2" fill="#2E6FD0"/>`,
    front: `<path d="M18.5 28 C18 15 25 12 32 12 C39 12 46 15 45.5 28 C43 21 37 18.5 32 21.5 C27 18.5 21 21 18.5 28Z" fill="${HAIR}"/>`,
  },
  youBoy: {
    bg: '#8FD0F5',
    skin: '#B87A4C',
    shirt: '#2E6FD0',
    kid: true,
    front: `<path d="M18.5 27 C17.5 15 25 11 32 11 C39 11 46.5 15 45.5 27 C43.5 21 40 19 36 19.5 L34 16.5 L31.5 20 L28 17.5 L26.5 20.5 C22.5 21 20 23.5 18.5 27Z" fill="${HAIR}"/>`,
  },
  mama: {
    bg: '#F7B9A8',
    skin: '#C88A5C',
    shirt: '#2A9D8F',
    back: `<path d="M17 31 C15.5 14 24 10 32 10 C40 10 48.5 14 47 31 C47.5 37 48.5 42 46.5 47 L17.5 47 C15.5 42 16.5 37 17 31Z" fill="${HAIR}"/>`,
    front: `<path d="M19 27 C19.5 15 27 11.5 34 12 C41 12.5 45.5 18 45 26 C41 20 34 17.5 27 21 C24 22.5 21 24.5 19 27Z" fill="${HAIR}"/>`,
    extra: `<circle cx="19" cy="34" r="1.6" fill="#F4B400"/><circle cx="45" cy="34" r="1.6" fill="#F4B400"/>`,
  },
  papa: {
    bg: '#B9DBA3',
    skin: '#A86D44',
    shirt: '#3E7D4F',
    front: `<path d="M19 25 C19 15 25 12 32 12 C39 12 45 15 45 25 C43 19 38 17.5 32 17.5 C26 17.5 21 19 19 25Z" fill="${HAIR}"/>`,
    shirtx: `<path d="M26.5 46 l5.5 5.5 5.5 -5.5" fill="none" stroke="#2A5A37" stroke-width="2.2" stroke-linejoin="round"/>`,
    extra: `<path d="M26.8 32.6 q2.6-2 5.2-.4 q2.6-1.6 5.2.4 q-2.2 1.9-5.2.8 q-3 1.1-5.2-.8Z" fill="${HAIR}"/>`,
    mouthY: 1,
  },
  lola: {
    bg: '#D9C6EE',
    skin: '#C88A5C',
    shirt: '#7B5EA7',
    browC: '#9C9893',
    back: `<circle cx="32" cy="11.5" r="6.2" fill="#D4D2CF"/>`,
    front: `<path d="M19 26 C19 15 25 13 32 13 C39 13 45 15 45 26 C42 19 37 17 32 18 C27 17 22 19 19 26Z" fill="#D4D2CF"/>`,
    extra: `<g fill="none" stroke="#5B4636" stroke-width="1.4"><circle cx="27" cy="29.5" r="3.9"/><circle cx="37" cy="29.5" r="3.9"/><path d="M30.9 29.5h2.2"/></g>`,
  },
  migo: {
    bg: '#B8E6D8',
    skin: '#D7A178',
    shirt: '#F4B400',
    kid: true,
    shirtx: `<path d="M12.5 54h39M11 59.5h42" stroke="#D97F00" stroke-width="2.2"/>`,
    shirtxTall: `<path d="M11.5 54h41M9 60h46M8 66h48M7.5 72h49M7.2 78h49.6" stroke="#D97F00" stroke-width="2.2"/>`,
    front: `<path d="M20 25 C20 16 26 13 32 13 C38 13 44 16 44 25 C40 21 36 20 32 20 C28 20 24 21 20 25Z" fill="${HAIR}"/><path d="M31 13.5 q1.5-5.5 6-4.5 q-3.5 1-3.5 4.5Z" fill="${HAIR}"/>`,
  },
  tonton: {
    bg: '#FFC99A',
    skin: '#A86D44',
    shirt: '#F26B3A',
    kid: true,
    front: `<path d="M18 23 C18 12 26 9 32 9 C38 9 46 12 46 23 C40 20 24 20 18 23Z" fill="#2B59C3"/><path d="M18.5 21.5 C14 20.5 11 21.5 9.5 24 C12.5 25 15.5 25 19 24Z" fill="#1E3F8F"/><circle cx="32" cy="9.6" r="1.5" fill="#1E3F8F"/>`,
  },
  isay: {
    bg: '#CDEBF2',
    skin: '#B87A4C',
    shirt: '#E8577E',
    kid: true,
    back: `<path d="M16 30 C14.500 14 24 10 32 10 C40 10 49.500 14 48 30 C48.500 37 47.500 41 45 43.500 L19 43.500 C16.500 41 15.500 37 16 30Z" fill="${HAIR}"/>`,
    front: `<path d="M18.500 29 C17.500 16 25 12 32 12 C39 12 46.500 16 45.500 29 C44.500 25 42.500 23.600 40 23.800 L24 23.800 C21.500 23.600 19.500 25 18.500 29Z" fill="${HAIR}"/><path d="M17.800 20.500 C23 10.500 41 10.500 46.200 20.500" fill="none" stroke="#F4B400" stroke-width="3" stroke-linecap="round"/>`,
  },
  kuya: {
    bg: '#C9D3F2',
    skin: '#B87A4C',
    shirt: '#5A4FCF',
    front: `<path d="M18.5 27 C17 13 25 9.5 32 10 C40 10 47 14 45.5 27 C44 22 42 19 38 18 C35 20 30 20 27 18 C23 19 20 22 18.5 27Z" fill="${HAIR}"/>`,
  },
  teacher: {
    bg: '#F9D5E5',
    skin: '#C88A5C',
    shirt: '#8E3B5A',
    back: `<path d="M17.5 33 C16 16 24 10.5 32 10.5 C40 10.5 48 16 46.5 33 C46.5 38 44.5 41 41.5 41 L22.5 41 C19.5 41 17.5 38 17.5 33Z" fill="${HAIR}"/>`,
    front: `<path d="M19 26.5 C19.5 16 26 12 32 12 C38 12 44.5 16 45 26.5 C42 21 37 18.5 31 19.5 C26 20.5 21.5 23 19 26.5Z" fill="${HAIR}"/>`,
    shirtx: `<path d="M24.5 46.5 L32 57 L39.5 46.5" fill="none" stroke="#2E6FD0" stroke-width="1.6"/><rect x="28.5" y="56" width="7" height="9" rx="1.2" fill="#FFFFFF" stroke="#2E6FD0" stroke-width="1.2"/>`,
    extra: `<circle cx="19" cy="34" r="1.4" fill="#E9E1D0"/><circle cx="45" cy="34" r="1.4" fill="#E9E1D0"/>`,
  },
  tanod: {
    bg: '#FFE0A3',
    skin: '#A86D44',
    shirt: '#1F3A68',
    shirtx: `<path d="M12 66 C12 54 18 48.5 25.5 46.8 L28.5 66Z M52 66 C52 54 46 48.5 38.5 46.8 L35.5 66Z" fill="#F28C28"/><path d="M14 58 H27.5 M36.5 58 H50" stroke="#FFE066" stroke-width="2.2"/>`,
    shirtxTall: `<path d="M9 84 C9 62 16 50 25.5 46.8 L28.5 84Z M55 84 C55 62 48 50 38.5 46.8 L35.5 84Z" fill="#F28C28"/><path d="M11 62 H27.5 M36.5 62 H53 M10 72 H28 M36 72 H54" stroke="#FFE066" stroke-width="2.2"/>`,
    front: `<path d="M18 22 C18 13 25 9.5 32 9.5 C39 9.5 46 13 46 22 C40 19.5 24 19.5 18 22Z" fill="#1F3A68"/><path d="M17 21.5 C22 23.5 42 23.5 47 21.5 L47.5 23 C42 25.2 22 25.2 16.5 23Z" fill="#152B4F"/><text x="32" y="18.2" text-anchor="middle" font-size="4.6" font-weight="800" fill="#FFE066" font-family="Grandstander, Trebuchet MS, sans-serif">TANOD</text>`,
  },
  firefighter: {
    bg: '#FFD2C2',
    skin: '#B87A4C',
    shirt: '#C9A05A',
    shirtx: `<path d="M10 58 H54 M9 63 H55" stroke="#E6E6E6" stroke-width="2.4"/><path d="M10 60.5 H54" stroke="#F4D35E" stroke-width="1.2"/>`,
    shirtxTall: `<path d="M9 62 H55 M8 70 H56" stroke="#E6E6E6" stroke-width="2.6"/><path d="M9 66 H55" stroke="#F4D35E" stroke-width="1.4"/>`,
    front: `<path d="M16.5 22 C16.5 11 24 7 32 7 C40 7 47.5 11 47.5 22Z" fill="#D62828"/><path d="M12 21 C20 24 44 24 52 21 L52.5 23.5 C44 27 20 27 11.5 23.5Z" fill="#A61B1B"/><path d="M32 7.5 V21" stroke="#A61B1B" stroke-width="2"/><rect x="28.5" y="11" width="7" height="8" rx="1.5" fill="#F4D35E" stroke="#A61B1B" stroke-width="1"/>`,
  },
  police: {
    bg: '#CFE3FF',
    skin: '#C88A5C',
    shirt: '#2B4C8C',
    shirtx: `<path d="M39 52 l2.5 -2 2.5 2 -0.8 3.4 -1.7 1 -1.7 -1Z" fill="#F4D35E" stroke="#1E2F57" stroke-width=".6"/><path d="M26.5 46 l5.5 4.5 5.5 -4.5" fill="none" stroke="#1E2F57" stroke-width="1.8"/>`,
    front: `<path d="M17 20.5 C17 12.5 24.5 9 32 9 C39.5 9 47 12.5 47 20.5Z" fill="#1E2F57"/><path d="M17.5 20 C23 22.8 41 22.8 46.5 20 L47 22.3 C41 25 23 25 17 22.3Z" fill="#0F1A33"/><circle cx="32" cy="15" r="2.4" fill="#F4D35E"/>`,
  },
  neighbor: {
    bg: '#FFE4B5',
    skin: '#D7A178',
    shirt: '#E76F51',
    back: `<g fill="${HAIR}"><circle cx="20" cy="22" r="6"/><circle cx="26" cy="15" r="6"/><circle cx="34" cy="12.5" r="6.5"/><circle cx="42" cy="16" r="6"/><circle cx="46" cy="24" r="5.5"/><circle cx="18" cy="31" r="4.5"/><circle cx="46.5" cy="32" r="4.5"/></g>`,
    front: `<path d="M20 25 C21 17 27 14.5 32 15 C38 15 43 17.5 44 25 C40 21.5 35.5 20.5 32 21.5 C28 20.5 24 21.5 20 25Z" fill="${HAIR}"/>`,
    shirtx: `<g fill="#FFFFFF" opacity=".85"><circle cx="20" cy="56" r="1.6"/><circle cx="27" cy="60" r="1.6"/><circle cx="40" cy="57" r="1.6"/><circle cx="46" cy="61" r="1.6"/><circle cx="33" cy="62" r="1.6"/></g>`,
  },
};
const ICONS = {
  radio: {
    bg: '#F2E2B8',
    fy: 28,
    body: '<path d="M44 26 L52 11" stroke="#3B2F25" stroke-width="2.2" stroke-linecap="round"/><circle cx="52" cy="11" r="2.2" fill="#3B2F25"/><path d="M56 8 q3 3 0 6M59.5 5 q5 6 0 12" fill="none" stroke="#C0392B" stroke-width="1.6" stroke-linecap="round"/><rect x="10" y="25" width="44" height="28" rx="6" fill="#D2483A" stroke="#3B2F25" stroke-width="2"/><circle cx="23" cy="39" r="8.5" fill="#2E2A28"/><g fill="#8A8480"><circle cx="20" cy="36" r="1"/><circle cx="23" cy="36" r="1"/><circle cx="26" cy="36" r="1"/><circle cx="20" cy="39" r="1"/><circle cx="23" cy="39" r="1"/><circle cx="26" cy="39" r="1"/><circle cx="20" cy="42" r="1"/><circle cx="23" cy="42" r="1"/><circle cx="26" cy="42" r="1"/></g><rect x="35" y="31" width="14" height="7" rx="1.5" fill="#F7E9C0" stroke="#3B2F25" stroke-width="1.2"/><path d="M39 31v7" stroke="#C0392B" stroke-width="1.2"/><circle cx="42" cy="45.5" r="3.2" fill="#F4B400" stroke="#3B2F25" stroke-width="1.2"/>',
  },
  pa: {
    bg: '#E3E8F2',
    fy: 22,
    body: '<path d="M17 40 V60" stroke="#3B2F25" stroke-width="2.6"/><rect x="11" y="27" width="9" height="13" rx="2" fill="#7A8396" stroke="#3B2F25" stroke-width="2"/><path d="M20 27 L33 27 L47 17 V50 L33 40 L20 40Z" fill="#AEB6C6" stroke="#3B2F25" stroke-width="2" stroke-linejoin="round"/><path d="M52 25 q5 8.5 0 17 M56.5 20 q9 13.5 0 27" fill="none" stroke="#2E6FD0" stroke-width="2.2" stroke-linecap="round"/>',
  },
  door: {
    bg: '#E9E2D6',
    fy: 24,
    body: '<rect x="19" y="8" width="27" height="50" rx="2" fill="#8A5A36" stroke="#3B2F25" stroke-width="2"/><rect x="24" y="13" width="17" height="14" fill="#BFD9E8" stroke="#3B2F25" stroke-width="1.4"/><circle cx="41" cy="36" r="2.4" fill="#F4D35E" stroke="#3B2F25" stroke-width="1"/><text x="32.5" y="52" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFDF7" font-family="Grandstander, Trebuchet MS, sans-serif">?</text>',
  },
};
function face(L, mood, tall) {
  mood = mood || 'calm';
  const my = L.mouthY || 0;
  const eyes = {
    calm: `<circle cx="27" cy="29.5" r="1.9" fill="${HAIR}"/><circle cx="37" cy="29.5" r="1.9" fill="${HAIR}"/>`,
    happy: `<path d="M25 30.2 q2-2.6 4 0M35 30.2 q2-2.6 4 0" fill="none" stroke="${HAIR}" stroke-width="1.8" stroke-linecap="round"/>`,
    worried: `<circle cx="27" cy="30" r="1.9" fill="${HAIR}"/><circle cx="37" cy="30" r="1.9" fill="${HAIR}"/>`,
    shock: `<circle cx="27" cy="29.5" r="2.5" fill="${HAIR}"/><circle cx="37" cy="29.5" r="2.5" fill="${HAIR}"/><circle cx="27.8" cy="28.7" r=".8" fill="#fff"/><circle cx="37.8" cy="28.7" r=".8" fill="#fff"/>`,
  }[mood];
  const brows = {
    calm: 'M24.5 25 q2.5-1.4 5 0M34.5 25 q2.5-1.4 5 0',
    happy: 'M24.5 24.2 q2.5-1.6 5 0M34.5 24.2 q2.5-1.6 5 0',
    worried: 'M24.5 25.4 L29.5 23.4M34.5 23.4 L39.5 25.4',
    shock: 'M24.5 22.8 q2.5-2 5 0M34.5 22.8 q2.5-2 5 0',
  }[mood];
  const mouth = {
    calm: `<path d="M28.5 ${35 + my} q3.5 2.6 7 0" fill="none" stroke="#6B2A22" stroke-width="1.7" stroke-linecap="round"/>`,
    happy: `<path d="M27.5 ${34 + my} q4.5 5.6 9 0Z" fill="#7A2E26"/>`,
    worried: `<path d="M28.5 ${36.6 + my} q3.5-2.2 7 0" fill="none" stroke="#6B2A22" stroke-width="1.7" stroke-linecap="round"/>`,
    shock: `<ellipse cx="32" cy="${36 + my}" rx="2.3" ry="2.9" fill="#7A2E26"/>`,
  }[mood];
  const blush =
    L.kid || mood === 'happy'
      ? '<circle cx="23.8" cy="33.6" r="2.4" fill="#E9806E" opacity=".5"/><circle cx="40.2" cy="33.6" r="2.4" fill="#E9806E" opacity=".5"/>'
      : '';
  const vb = tall ? '0 0 64 84' : '0 0 64 64';
  const bg = tall ? '' : `<rect width="64" height="64" fill="${L.bg}"/>`;
  const body = tall
    ? `<path d="M7 84 C7 64 10 52 20 47.6 C24 46 28 45.5 32 45.5 C36 45.5 40 46 44 47.6 C54 52 57 64 57 84Z" fill="${L.shirt}"/>`
    : `<path d="M9 66 C9 51 19 45.5 32 45.5 C45 45.5 55 51 55 66Z" fill="${L.shirt}"/>`;
  const shirtx = tall ? L.shirtxTall || L.shirtx || '' : L.shirtx || '';
  return `<svg viewBox="${vb}" aria-hidden="true">${bg}${body}${L.back || ''}<rect x="28" y="37" width="8" height="10" rx="2" fill="${L.skin}"/>${shirtx}<circle cx="19" cy="29.5" r="2.7" fill="${L.skin}"/><circle cx="45" cy="29.5" r="2.7" fill="${L.skin}"/><ellipse cx="32" cy="28.5" rx="13" ry="14" fill="${L.skin}"/>${L.front || ''}${blush}<path d="${brows}" fill="none" stroke="${L.browC || HAIR}" stroke-width="1.6" stroke-linecap="round"/>${eyes}${L.extra || ''}${mouth}</svg>`;
}

export const portrait = (who, hero, mood = 'happy') => {
  const ic = ICONS[who];
  if (ic)
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="${ic.bg}"/>${ic.body}</svg>`;
  return face(LOOKS[who === 'you' ? (hero === 'kuya' ? 'youBoy' : 'youGirl') : who] ?? LOOKS.tonton, mood);
};
export const plate = (who, hero) =>
  ICONS[who]
    ? ICONS[who].bg
    : (LOOKS[who === 'you' ? (hero === 'kuya' ? 'youBoy' : 'youGirl') : who] ?? { bg: '#ffe27a' }).bg;
