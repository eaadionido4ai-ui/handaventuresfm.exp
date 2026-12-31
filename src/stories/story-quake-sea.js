// @title The Big Shake by the sea
// @brand The Big Shake
/* Story: a strong earthquake near the sea, the signs of a tsunami, the climb to the hill and the long wait.
     Written for the standalone edition on December 22, 2026. Duck, Cover and Hold first and then high ground at once; Shake, Drop, Roar;
     2 to 5 minutes; never going down to look or to get fish; more than one wave; and staying up until the warning is canceled follow PHIVOLCS.
     Nobody is shown caught by the water. The waves are seen from the hill. */
const STORY = {
  id: 'quake-sea',
  hazard: 'earthquake',
  heading: 'Ready for the Big Shake by the sea?',
  intro:
    'It’s a sunny weekend at your house by the sea, until the ground shakes and the water does something strange. Talk with your family, make choices, and see what happens. Safe choices earn <b>safety stars</b>, and there are <b>4 endings</b> to find.',
  storageKey: 'bigshake-sea-endings-v1',
  radioLabel: 'Radio · PHIVOLCS update',
  cast: ['papa', 'mama', 'lola', 'migo', 'tonton', 'tanod', 'radio'],
  grownups:
    'For grown-ups: made for kids about 7 to 12 years old. If your home is near the sea, play together, then walk the way to high ground as a family. The family and the earthquake in this story are made up.',
  start: 't_sign',
  startChip: 'Saturday afternoon',
  endChip: 'Sunday · 2:00 PM',
  endStatus: { k: 'text', t: 'Safe to go home', s: 'Stay away from the beach', tone: 'ok' },
  special: { flag: 'beach', ending: 'beach' },
  endings: {
    hero: {
      name: 'Tsunami Smart Hero',
      text: 'You knew the signs, went up the hill fast and stayed there until it was safe.',
      line: { who: 'papa', mood: 'happy', say: 'You saw the signs and told everyone. I’m so proud of you, anak!' },
    },
    safe: {
      name: 'Safe on the Hill',
      text: 'Your family is safe on high ground. A few choices were risky, but you learned from them. You’re almost a Tsunami Smart Hero!',
      line: {
        who: 'mama',
        mood: 'happy',
        say: 'We’re all here, and that’s what matters most. Let’s walk the path to the hill every month.',
      },
    },
    lucky: {
      name: 'That Was Close',
      text: 'Everyone is okay, but some choices could have gotten someone hurt. Play again and look for the safer path!',
      line: {
        who: 'lola',
        mood: 'worried',
        say: 'We were lucky this time, apo. Next time, we go up the hill right away.',
      },
    },
    beach: {
      name: 'The Sea Came Back',
      color: '#6656C4',
      icon: 'wave',
      text: 'You went down to the beach when the sea pulled back. That is a sign of a tsunami. Don’t go closer to look. Go up to high ground!',
      line: {
        who: 'tanod',
        mood: 'worried',
        say: 'When the sea pulls back, it returns very fast. Never go near it. Go up!',
      },
    },
  },
  scenes: {
    t_sign: {
      time: 'Saturday · 4:00 PM',
      status: { k: 'text', t: 'At the beach', s: 'A sunny afternoon', tone: 'info' },
      title: 'The sign with a wave',
      text: [
        'You and Migo are playing on the beach in front of your house.',
        { who: 'migo', mood: 'happy', say: '{sib}, look! That sign has a big wave and a running person!' },
        {
          who: 'papa',
          say: 'It shows the way to high ground. A strong earthquake can make big, fast waves called a tsunami.',
        },
        { who: 'papa', mood: 'happy', say: 'I’m going to walk up the path now. Do you want to come?' },
      ],
      choices: [
        {
          label: 'Walk up the path with Papa and learn the way.',
          say: 'Let’s go, Pa! Come on, Migo!',
          mood: 'happy',
          kind: 'good',
          flag: 'route',
          head: 'Now you know the way!',
          result: [
            'You follow the arrows up the hill and count your steps.',
            { who: 'papa', mood: 'happy', say: 'This is our safe place, high above the sea. Remember the way, okay?' },
          ],
          tip: 'If you live near the sea, learn the way to high ground. Walk it with your family, so everyone can find it fast.',
          next: 't_shake',
        },
        {
          label: 'Keep building your sandcastle and learn the way another day.',
          say: 'Maybe tomorrow, Pa. Our sandcastle isn’t done yet!',
          mood: 'happy',
          kind: 'bad',
          head: 'Learn it early!',
          result: [
            {
              who: 'papa',
              say: 'All right, but let’s not wait too long. Earthquakes don’t tell us when they’re coming.',
            },
            'You dig in the sand until the sun goes down.',
          ],
          tip: 'If you live near the sea, learn the way to high ground. Walk it with your family, so everyone can find it fast.',
          next: 't_shake',
        },
      ],
    },
    t_shake: {
      time: 'Sunday · 7:10 AM',
      status: { k: 'text', t: 'Earthquake!', s: 'Intensity VII · Destructive', tone: 'alarm' },
      title: 'Shaking at breakfast',
      text: [
        { sfx: 'RUMBLE!' },
        'You are eating breakfast when the whole house starts to shake. It’s so strong that you can hardly stand.',
        'Plates slide off the table. The shaking goes on and on.',
        { who: 'migo', mood: 'shock', say: '{sib}! Let’s run to the beach!' },
      ],
      choices: [
        {
          label: 'Get under the table, cover your head and hold on.',
          say: 'No, Migo! Under the table! Cover your head and hold on!',
          mood: 'worried',
          kind: 'good',
          head: 'Duck, cover and hold!',
          result: [
            'You and Migo hold on to the table legs until the shaking stops.',
            { who: 'mama', mood: 'worried', say: 'Is everyone okay? That was very strong and very long.' },
          ],
          tip: 'When the ground shakes, Duck, Cover and Hold first. If you are near the sea, go to high ground as soon as the shaking stops.',
          next: 't_sea',
        },
        {
          label: 'Run out to the open beach with Migo.',
          say: 'Okay, come on! Run!',
          mood: 'shock',
          kind: 'bad',
          head: 'Too risky!',
          result: [
            'The floor moves, and you both fall near the door.',
            { who: 'papa', mood: 'shock', say: 'Get down and cover your heads!' },
            'You stay down until the shaking stops.',
          ],
          tip: 'Don’t run while the ground is shaking, and don’t go to the beach. Duck, Cover and Hold first. Then go to high ground.',
          next: 't_sea',
        },
      ],
    },
    t_sea: {
      time: 'Sunday · 7:12 AM',
      status: { k: 'text', t: 'Shaking stopped', s: 'Look at the sea!', tone: 'alarm' },
      title: 'Where did the sea go?',
      text: [
        'You all step outside. The sea has moved far, far back. Fish are jumping on the wet sand.',
        { who: 'tonton', mood: 'happy', say: 'Look at all the fish! Let’s get some before the water comes back!' },
        { who: 'you', mood: 'worried', think: 'A strong shake. Then the sea pulled back. I know that sign…' },
      ],
      choices: [
        {
          label: 'Shout “Tsunami!” and go up the hill right away.',
          say: 'Tsunami! Leave the fish, Tonton! Everyone, up the hill!',
          mood: 'worried',
          kind: 'good',
          head: 'You knew the signs!',
          result: [
            { who: 'papa', mood: 'worried', say: 'You’re right, anak! No packing. We go up now!' },
            'Tonton drops his pail and runs to you.',
          ],
          tip: 'Remember Shake, Drop, Roar: a strong quake, a sudden change in the sea, or a loud roar. Even one sign means go to high ground right away.',
          next: 't_toy',
        },
        {
          label: 'Go down to the wet sand and help Tonton get fish.',
          say: 'Wow, so many! Wait for me, Tonton!',
          mood: 'happy',
          kind: 'bad',
          flag: 'beach',
          head: 'Get away from the sea!',
          result: [
            'You pick up a fish. Then you hear a low, loud roar, like a big truck.',
            { who: 'tanod', mood: 'shock', say: 'Get out of there! Run up the hill!' },
            'You drop the fish and run back to your family.',
          ],
          tip: 'When the sea pulls back, big waves may be coming. Don’t go down to look or to get fish. Go to high ground right away.',
          next: 't_toy',
        },
      ],
    },
    t_toy: {
      time: 'Sunday · 7:13 AM',
      status: { k: 'text', t: 'Go to high ground!', s: 'Every minute counts', tone: 'alarm' },
      title: 'The toy boat',
      text: [
        { who: 'papa', mood: 'worried', say: 'We go on foot. Lola, hold my arm!' },
        'Your Go Bag hangs right beside the door.',
        { who: 'migo', mood: 'worried', say: 'My toy boat is in the bedroom! Can we get it, {sib}? Please?' },
      ],
      choices: [
        {
          label: 'Grab only the Go Bag by the door and leave.',
          say: 'No time, Migo! Just the Go Bag. Let’s go!',
          mood: 'worried',
          kind: 'good',
          head: 'Fast and smart!',
          result: [
            'You take the bag with one hand and Migo with the other.',
            { who: 'mama', say: 'Good! We can get another toy, but we can’t get another you.' },
          ],
          tip: 'When a tsunami may be coming, don’t go back for things. Take your Go Bag only if it’s right beside you, and leave at once.',
          next: 't_wait',
        },
        {
          label: 'Run back to the bedroom and look for the toy boat.',
          say: 'I’ll get it! I’ll be fast!',
          mood: 'worried',
          kind: 'bad',
          head: 'Leave it!',
          result: [
            'You look under the bed, then behind the door. A whole minute goes by.',
            { who: 'papa', mood: 'shock', say: 'Leave it, anak! We have to go now!' },
            'Papa takes your hand, and you all hurry out.',
          ],
          tip: 'When a tsunami may be coming, don’t go back for things. Take your Go Bag only if it’s right beside you, and leave at once.',
          next: 't_wait',
        },
      ],
    },
    t_wait: {
      time: 'Sunday · 7:14 AM',
      status: { k: 'text', t: 'Go to high ground!', s: 'No siren yet', tone: 'alarm' },
      title: 'No siren',
      text: (s) => [
        s.flags.route
          ? 'You know this path! You lead everyone along the arrows.'
          : 'Which way is it? You look for the signs with arrows and follow them.',
        {
          who: 'tonton',
          mood: 'worried',
          say: 'I don’t hear a siren, and nobody sent a text. Should we stop and wait?',
        },
        { who: 'lola', say: 'I’m slow, apo, but I can still climb.' },
      ],
      choices: [
        {
          label: 'Keep climbing. The strong shaking was your warning.',
          say: 'Don’t stop! The shaking was our warning. Let’s help Lola!',
          mood: 'worried',
          kind: 'good',
          head: 'You didn’t wait!',
          result: [
            'You and Papa help Lola up the path, step by step.',
            'Near the top, you hear the barangay bell ringing behind you.',
          ],
          tip: 'A tsunami can reach the shore in 2 to 5 minutes. Don’t wait for a siren or a text. A strong quake near the sea is your warning.',
          next: 't_wave',
        },
        {
          label: 'Stop and wait for a text message before you climb.',
          say: 'Let’s wait here first. Maybe it’s nothing.',
          kind: 'bad',
          head: 'Don’t wait!',
          result: [
            'You stop and look at the phone. Nothing comes.',
            { who: 'tanod', mood: 'shock', say: 'Don’t stop there! Go up! Go up!' },
            'The tanod helps Lola, and you all climb again.',
          ],
          tip: 'A tsunami can reach the shore in 2 to 5 minutes. Don’t wait for a siren or a text. A strong quake near the sea is your warning.',
          next: 't_wave',
        },
      ],
    },
    t_wave: {
      time: 'Sunday · 7:25 AM',
      status: { k: 'text', t: 'On high ground', s: 'Tsunami warning', tone: 'alarm' },
      title: 'The first wave',
      text: [
        { sfx: 'ROAR!' },
        'From the hill, you see the sea rush in. It covers the beach, the road and the boats.',
        'Everyone up here is safe. After a while, the water slowly goes back.',
        { who: 'migo', say: 'It’s going away! Is it over? Can we go home now?' },
      ],
      choices: [
        {
          label: 'Stay on the hill, because more waves may come.',
          say: 'Not yet, Migo. There could be more waves. Let’s stay here.',
          kind: 'good',
          head: 'Good call!',
          result: [
            'Soon, a second wave comes in. It’s even higher than the first.',
            { who: 'mama', mood: 'worried', say: 'Thank goodness we all stayed up here.' },
          ],
          tip: 'A tsunami is many waves, not just one. The next wave can be bigger, and the waves can go on for hours. Stay on high ground.',
          next: 't_clear',
        },
        {
          label: 'Go down for a quick look at your house.',
          say: 'I’ll just check our house. I’ll be right back!',
          kind: 'bad',
          head: 'Come back up!',
          result: [
            'You go a few steps down the path.',
            { sfx: 'ROAR!' },
            'The sea is coming in again, higher than before! You run back up.',
            { who: 'papa', mood: 'shock', say: 'Stay up here, anak! More waves may still come!' },
          ],
          tip: 'A tsunami is many waves, not just one. The next wave can be bigger, and the waves can go on for hours. Stay on high ground.',
          next: 't_clear',
        },
      ],
    },
    t_clear: {
      time: 'Sunday · 12:30 PM',
      status: { k: 'text', t: 'Warning over', s: 'PHIVOLCS update', tone: 'info' },
      title: 'Going home',
      text: [
        'You wait on the hill for five hours. The neighbors share water and crackers.',
        {
          who: 'radio',
          say: 'PHIVOLCS has canceled the tsunami warning. Wait for your barangay to say that it’s safe to go home.',
        },
        { who: 'tonton', mood: 'happy', say: 'Finally! Let’s go to the beach and look for my pail!' },
      ],
      choices: [
        {
          label: 'Walk home with the grown-ups and stay away from the beach.',
          say: 'Not the beach, Tonton. Let’s stay with the grown-ups.',
          kind: 'good',
          head: 'Safe all the way home!',
          result: [
            'The tanod checks the road first. Then everyone walks down together.',
            { who: 'tanod', mood: 'happy', say: 'Thank you for waiting, kids. You helped keep everyone safe.' },
          ],
          tip: 'After a tsunami, stay away from the beach. There may be broken glass, fallen wires and strong waves. Let grown-ups check the way first.',
          next: 'END',
        },
        {
          label: 'Race Tonton down to the beach to find his pail.',
          say: 'I’ll race you!',
          mood: 'happy',
          kind: 'bad',
          head: 'Watch out!',
          result: [
            'Broken wood, glass and wires are all over the sand.',
            { who: 'tanod', mood: 'shock', say: 'Stop right there! Don’t touch anything!' },
            'He walks you both back to your family.',
          ],
          tip: 'After a tsunami, stay away from the beach. There may be broken glass, fallen wires and strong waves. Let grown-ups check the way first.',
          next: 'END',
        },
      ],
    },
  },
};

export default STORY;
