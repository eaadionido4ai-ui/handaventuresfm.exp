// @title Bagyong Kulog at school
// @brand Bagyong Kulog
/* Story: the same typhoon as story-typhoon.js, but it comes on a school day. Written for the standalone edition on December 22, 2026.
     Class goes on at Signal No. 1. Classes stop at Signal No. 2, and children who cannot be fetched safely stay at school with their teacher
     (Joint Memorandum Circular No. 1, s. 2026, and DepEd Order No. 22, s. 2024). Only grown-ups on the pickup card may take a child home. */
const STORY = {
  id: 'typhoon-school',
  hazard: 'typhoon',
  heading: 'Ready for Bagyong Kulog at school?',
  intro:
    'It’s a school day, and Bagyong Kulog is on its way. Listen to your teacher, make choices, and see what happens. Safe choices earn <b>safety stars</b>, and there are <b>4 endings</b> to find.',
  storageKey: 'kulog-school-endings-v1',
  radioLabel: 'Radio · PAGASA update',
  cast: ['teacher', 'isay', 'tonton', 'migo', 'mama', 'papa', 'tanod', 'radio', 'pa'],
  grownups:
    'For grown-ups: made for kids about 7 to 12 years old. Play together, then ask your school about its pickup plan. Bagyong Kulog, the school and the people in this story are made up.',
  start: 'k_card',
  startChip: 'Thursday morning',
  endChip: 'Friday · 8:00 AM',
  endStatus: { k: 'signal', n: 0 },
  special: { flag: 'out', ending: 'out' },
  endings: {
    hero: {
      name: 'Class Storm Hero',
      text: 'You listened to your teacher, looked after Migo and stayed safe at school all through Bagyong Kulog.',
      line: {
        who: 'teacher',
        mood: 'happy',
        say: 'You were calm, careful and kind the whole time. I’m so proud of you!',
      },
    },
    safe: {
      name: 'Safe at School',
      text: 'You made it through Bagyong Kulog safely at school. A few choices were risky, but you learned from them. You’re almost a Class Storm Hero!',
      line: { who: 'mama', mood: 'happy', say: 'You’re both safe! Thank you for looking after Migo, anak.' },
    },
    lucky: {
      name: 'Lucky School Day',
      text: 'Everyone is okay, but some choices could have gotten someone hurt. Play again and look for the safer path!',
      line: {
        who: 'teacher',
        mood: 'worried',
        say: 'We were lucky this time. Let’s practice our school’s typhoon plan again soon.',
      },
    },
    out: {
      name: 'Out in the Storm',
      color: '#6656C4',
      icon: 'cyclone',
      text: 'You left school while the storm was still strong. When your family can’t reach you, school is the safer place to stay.',
      line: {
        who: 'papa',
        mood: 'worried',
        say: 'We will always come for you, anak. Next time, please wait for us where it’s safe.',
      },
    },
  },
  scenes: {
    k_card: {
      time: 'Thursday · 9:00 AM',
      status: { k: 'signal', n: 1 },
      title: 'The pickup card',
      text: [
        {
          who: 'radio',
          say: 'Good morning! PAGASA reports that Bagyong Kulog will pass over our area tonight. Tropical Cyclone Wind Signal No. 1 is now raised.',
        },
        'It’s Thursday morning in Grade 5. The sky outside is gray, but there are still classes.',
        {
          who: 'teacher',
          say: 'Class, please fill in your pickup cards. Write who may take you home, and their phone numbers.',
        },
        { who: 'you', think: 'Mama’s number… it starts with 09. What comes next?', mood: 'worried' },
      ],
      choices: [
        {
          label: 'Fill in the card, and ask Ma’am Joy for help with the number.',
          say: 'Ma’am, can you help me with my Mama’s phone number?',
          kind: 'good',
          flag: 'card',
          head: 'Smart start!',
          result: [
            { who: 'teacher', mood: 'happy', say: 'Of course! Let’s read it together until you know it by heart.' },
            'You write down Mama and Papa, with their phone numbers.',
          ],
          tip: 'Learn a parent’s full name and phone number by heart. A pickup card tells your school which grown-ups may take you home.',
          next: 'k_noclass',
        },
        {
          label: 'Skip the card and draw a funny cyclone on it.',
          say: 'Everyone knows my Mama. I’ll draw instead!',
          mood: 'happy',
          kind: 'bad',
          head: 'That card matters!',
          result: [
            { who: 'isay', mood: 'happy', say: 'Ha ha! Your cyclone has eyebrows!' },
            { who: 'teacher', mood: 'worried', say: 'It’s a nice drawing, but I still need those names and numbers.' },
          ],
          tip: 'Learn a parent’s full name and phone number by heart. A pickup card tells your school which grown-ups may take you home.',
          next: 'k_noclass',
        },
      ],
    },
    k_noclass: {
      time: 'Thursday · 1:00 PM',
      status: { k: 'signal', n: 2 },
      title: 'No more class!',
      text: [
        {
          who: 'pa',
          say: 'Attention, please. PAGASA has raised Signal No. 2, so classes are suspended. Stay in your rooms until your family comes for you.',
        },
        { who: 'tonton', mood: 'happy', say: 'No more class! Let’s go play in the rain!' },
        {
          who: 'teacher',
          say: 'Not yet, class. Wait here with me. I’ll call your name when someone on your card arrives.',
        },
      ],
      choices: [
        {
          label: 'Stay in the room until Ma’am Joy calls your name.',
          say: 'Let’s wait here, Tonton. She has to call our names first.',
          kind: 'good',
          head: 'Good listening!',
          result: [{ who: 'teacher', mood: 'happy', say: 'Thank you. Now I know exactly where everyone is.' }],
          tip: 'When classes are suspended, stay with your teacher. Go home only with a grown-up on your pickup card.',
          next: 'k_court',
        },
        {
          label: 'Run out to the field and play in the rain.',
          say: 'Race you to the flagpole, Tonton!',
          mood: 'happy',
          kind: 'bad',
          flag: 'wet',
          head: 'Not playtime!',
          result: ['You and Tonton splash across the empty field. It’s fun, until the sky turns very dark.'],
          tip: 'No class does not mean playtime outside. Heavy rain can come with lightning, strong wind and flying things.',
          next: 'k_tree',
        },
      ],
    },
    k_tree: {
      time: 'Thursday · 1:10 PM',
      status: { k: 'signal', n: 2 },
      title: 'Thunder on the field',
      text: [
        { sfx: 'BOOM!' },
        'Lightning flashes across the sky, and the rain pours harder.',
        { who: 'tonton', mood: 'shock', say: 'That was so loud! Let’s hide under the big tree!' },
        { who: 'you', mood: 'worried', think: 'The tree is close. But our school building isn’t far either…' },
      ],
      choices: [
        {
          label: 'Run back inside the school building.',
          say: 'Not the tree! Let’s run back inside!',
          mood: 'worried',
          kind: 'good',
          head: 'Right move!',
          result: [
            'You both run to the corridor, soaking wet.',
            { who: 'teacher', mood: 'worried', say: 'I was so worried about you two! Come in and dry off.' },
          ],
          tip: 'When you hear thunder, go inside a building right away. Stay away from trees, poles and open fields, where lightning can strike.',
          next: 'k_dark',
        },
        {
          label: 'Wait under the big tree until the rain stops.',
          say: 'Okay, under the tree! Hurry!',
          kind: 'bad',
          head: 'Not under a tree!',
          result: [
            { sfx: 'CRACK!' },
            'A big branch snaps and crashes down right beside you!',
            { who: 'teacher', mood: 'shock', say: 'Get away from that tree! Come inside, now!' },
          ],
          tip: 'Never hide under a tree in a storm. Lightning can strike it, and strong wind can break its branches. Go inside a building.',
          next: 'k_dark',
        },
      ],
    },
    k_court: {
      time: 'Thursday · 2:30 PM',
      status: { k: 'signal', n: 2 },
      title: 'Where to wait',
      text: [
        'One by one, your classmates go home. The wind is getting louder.',
        { who: 'tonton', mood: 'happy', say: 'It’s boring here! Let’s wait in the covered court and play ball.' },
        { who: 'isay', mood: 'worried', say: 'The court has a roof, but no walls. Look how those trees bend!' },
      ],
      choices: [
        {
          label: 'Stay in the classroom, away from the windows.',
          say: 'Isay is right. Let’s stay here and play a word game.',
          mood: 'happy',
          kind: 'good',
          head: 'Good spot!',
          result: [
            { who: 'isay', mood: 'happy', say: 'Yes! Name something that goes in a Go Bag. I’ll start: flashlight!' },
          ],
          tip: 'In strong wind, wait inside a strong building, away from the windows. Stay where your school tells you to stay.',
          next: 'k_dark',
        },
        {
          label: 'Go to the covered court and play ball.',
          say: 'Just one game! Come on, Tonton!',
          mood: 'happy',
          kind: 'bad',
          head: 'Too open!',
          result: [
            { sfx: 'WHOOSH!' },
            'Wind blasts through the open sides. Something bangs on the roof above you!',
            { who: 'teacher', mood: 'shock', say: 'It’s not safe here! Everyone, back to the classroom!' },
          ],
          tip: 'A covered court has a roof but no walls. Strong wind can blow things in or tear off parts of the roof. Wait in a strong building.',
          next: 'k_dark',
        },
      ],
    },
    k_dark: {
      time: 'Thursday · 4:00 PM',
      status: { k: 'signal', n: 2 },
      title: 'Lights out',
      text: (s) => [
        s.flags.wet
          ? {
              who: 'teacher',
              say: 'Here, dry shirts from the lost and found box. Wet clothes can make you feel very cold.',
            }
          : null,
        'The roof of the Grade 1 room is leaking, so Migo’s class moves in with yours.',
        { sfx: 'CLICK!' },
        'The lights go out. The wind howls outside.',
        { who: 'migo', mood: 'shock', say: '{sib}, I’m scared! I want to go home!' },
      ],
      choices: [
        {
          label: 'Sit with Migo and breathe slowly together.',
          say: 'I’m right here, Migo. Breathe with me. In… and out.',
          kind: 'good',
          head: 'You helped him feel safe!',
          result: [
            { who: 'migo', say: 'In… and out. Okay. Will you stay beside me?' },
            { who: 'teacher', mood: 'happy', say: 'That was kind of you. Let’s all breathe together, class.' },
          ],
          tip: 'It’s okay to feel scared in a storm. Breathe slowly, stay close to someone you trust, and tell a grown-up how you feel.',
          next: 'k_road',
        },
        {
          label: 'Take Migo to the window to watch the storm.',
          say: 'Don’t cry, Migo. Let’s watch the lightning! It’s like a show.',
          kind: 'bad',
          head: 'Too close to the glass!',
          result: [
            { sfx: 'BANG!' },
            'Something hits the window. Migo screams and hides behind you.',
            { who: 'teacher', mood: 'shock', say: 'Come away from the windows! The glass could break.' },
          ],
          tip: 'Stay away from windows in strong wind. Flying things can break the glass. Sit on the far side of the room.',
          next: 'k_road',
        },
      ],
    },
    k_road: {
      time: 'Thursday · 5:30 PM',
      status: { k: 'signal', n: 3 },
      title: 'The road is closed',
      text: (s) => [
        {
          who: 'radio',
          say: 'Signal No. 3 is now raised. Strong winds and heavy rain are expected tonight. Please stay indoors.',
        },
        s.flags.card
          ? {
              who: 'teacher',
              mood: 'happy',
              say: 'Your card is complete, so I reached your Mama right away. She just wrote back.',
            }
          : {
              who: 'teacher',
              mood: 'worried',
              say: 'Your card was blank, so it took me an hour to find your Mama’s number. She just wrote back.',
            },
        { sfx: 'BZZT!' },
        {
          who: 'mama',
          via: 'text',
          mood: 'worried',
          say: 'A tree fell on the road, and we can’t reach the school yet. Please keep our children with you. We love them!',
        },
        { who: 'you', mood: 'worried', think: 'Our house is only a few streets away. I know the way…' },
      ],
      choices: [
        {
          label: 'Stay at school tonight with Migo and Ma’am Joy.',
          say: 'We’ll stay here, Ma’am. Please tell Mama we’re okay.',
          kind: 'good',
          head: 'Brave choice!',
          result: [
            {
              who: 'teacher',
              mood: 'happy',
              say: 'I’m telling her now. We have food, water and mats, and I’m staying right here with you.',
            },
          ],
          tip: 'If the way home is dangerous, school is the safer place to stay. Your teachers will look after you until your family can come.',
          next: 'k_night',
        },
        {
          label: 'Slip out with Migo and walk home by yourselves.',
          say: 'Come on, Migo. It’s near. We can run home.',
          kind: 'bad',
          flag: 'out',
          head: 'Turn back!',
          result: [
            'At the gate, the wind is so strong that you can hardly stand.',
            { sfx: 'WHOOSH!' },
            'A metal roof sheet flies across the street!',
            { who: 'tanod', mood: 'shock', say: 'Stop right there, kids! Hold on to me. We’re going back inside.' },
            'Tanod Ben brings you both back to Ma’am Joy.',
          ],
          tip: 'Never walk home by yourselves in a storm, even if your house is near. Stay at school until your family can come for you.',
          next: 'k_night',
        },
      ],
    },
    k_night: {
      time: 'Thursday · 8:30 PM',
      status: { k: 'signal', n: 3 },
      title: 'A night at school',
      text: [
        'You eat crackers by flashlight, and Ma’am Joy rolls out the mats.',
        { who: 'isay', mood: 'happy', say: 'It’s like a sleepover, but with a very noisy guest outside!' },
        { who: 'you', mood: 'worried', think: 'I need to use the restroom. But the corridor is so dark…' },
      ],
      choices: [
        {
          label: 'Tell Ma’am Joy, and go with her and a buddy.',
          say: 'Ma’am, I need to use the restroom. Can someone come with me?',
          kind: 'good',
          head: 'Never alone!',
          result: [
            { who: 'teacher', mood: 'happy', say: 'Of course. Thank you for telling me. Tonton, please come with us.' },
            'You stay close to the wall and come right back.',
          ],
          tip: 'When you stay somewhere new, tell a grown-up where you are going and take a buddy. Then someone always knows where you are.',
          next: 'k_field',
        },
        {
          label: 'Go by yourself, since it will only take a minute.',
          think: 'I’ll be quick. Nobody needs to know.',
          kind: 'bad',
          head: 'Take a buddy!',
          result: [
            'You open the door.',
            { sfx: 'WHOOSH!' },
            'Rain blows in, and you slip on the wet floor!',
            {
              who: 'teacher',
              mood: 'worried',
              say: 'Are you hurt? Please tell me next time, even if it’s only for a minute.',
            },
          ],
          tip: 'When you stay somewhere new, tell a grown-up where you are going and take a buddy. Then someone always knows where you are.',
          next: 'k_field',
        },
      ],
    },
    k_field: {
      time: 'Friday · 7:00 AM',
      status: { k: 'signal', n: 0 },
      title: 'The big puddle',
      text: [
        { who: 'radio', say: 'Good morning! Bagyong Kulog has moved away. All wind signals are now lifted.' },
        'Branches, leaves and a bent metal sheet cover the field. In the middle is one huge puddle.',
        { who: 'tonton', mood: 'happy', say: 'It’s like a swimming pool! Let’s jump in!' },
        { who: 'teacher', say: 'Wait there, please. We’re still checking the school grounds.' },
      ],
      choices: [
        {
          label: 'Wait until the teachers finish checking the field.',
          say: 'Let’s wait, Tonton. We can’t see what’s under that water.',
          kind: 'good',
          head: 'Worth the wait!',
          result: [
            { who: 'teacher', mood: 'happy', say: 'Good thinking. We just found nails and broken glass in there.' },
            'Then you hear a voice you know at the gate. It’s Mama!',
          ],
          tip: 'After a typhoon, wait until grown-ups check the area. Puddles can hide nails, glass and holes, and dirty water can make you sick.',
          next: 'END',
        },
        {
          label: 'Jump into the big puddle with Tonton.',
          say: 'Swimming time!',
          mood: 'happy',
          kind: 'bad',
          head: 'Out of the water!',
          result: [
            { sfx: 'SPLASH!' },
            'You feel something sharp under the water. It’s a nail, right beside your foot!',
            { who: 'teacher', mood: 'shock', say: 'Out of there, please! Let me check your feet.' },
            'You wash with soap and clean water. Then you hear Mama at the gate.',
          ],
          tip: 'After a typhoon, wait until grown-ups check the area. Puddles can hide nails, glass and holes, and dirty water can make you sick.',
          next: 'END',
        },
      ],
    },
  },
};

export default STORY;
