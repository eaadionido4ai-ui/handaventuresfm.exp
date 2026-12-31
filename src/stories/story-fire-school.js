// @title Smoke at School
// @brand Smoke at School
/* Story: a fire starts in a school storeroom while classes are going on. Written for the standalone edition on December 22, 2026.
     Clear exits and ramps, treating every alarm as real, closing doors, a second way out, the head count and Stop, Drop and Roll follow
     DepEd fire drill orders, Bureau of Fire Protection reminders and school fire safety guides. */
const STORY = {
  id: 'fire-school',
  hazard: 'fire',
  heading: 'Ready for Smoke at School?',
  intro:
    'It’s a busy Wednesday at school, until smoke comes from under a door. Talk with your teacher and classmates, make choices, and see what happens. Safe choices earn <b>safety stars</b>, and there are <b>4 endings</b> to find.',
  storageKey: 'smoke-school-endings-v1',
  cast: ['teacher', 'isay', 'tonton', 'firefighter'],
  grownups:
    'For grown-ups: made for kids about 7 to 12 years old. Play together, then ask your school about its fire drills and its plan for children who need help getting out. The school, the fire and the people in this story are made up.',
  start: 'f_ramp',
  startChip: 'Wednesday morning',
  endChip: 'Friday · 10:00 AM',
  endStatus: { k: 'text', t: 'Fire out', s: 'Everyone is safe', tone: 'ok' },
  special: { flag: 'back', ending: 'back' },
  endings: {
    hero: {
      name: 'Fire Drill Hero',
      text: 'You kept the way out clear, listened to the bell and helped your whole class get out of the building.',
      line: {
        who: 'teacher',
        mood: 'happy',
        say: 'You stayed calm, and you thought of everyone. I’m so proud of you!',
      },
    },
    safe: {
      name: 'Out and Counted',
      text: 'Your class got out safely. A few choices were risky, but you learned from them. You’re almost a Fire Drill Hero!',
      line: { who: 'isay', mood: 'happy', say: 'We all got out! Let’s be even faster at the next drill.' },
    },
    lucky: {
      name: 'Smoky School Day',
      text: 'Everyone is okay, but some choices could have gotten someone hurt. Play again and look for the safer path!',
      line: {
        who: 'teacher',
        mood: 'worried',
        say: 'We were lucky this time. Let’s practice our fire drill again next week.',
      },
    },
    back: {
      name: 'Back for Tonton',
      color: '#6656C4',
      icon: 'flame',
      text: 'You ran back into the smoke to look for your friend. Once you are out, stay out, and tell a grown-up who is missing.',
      line: {
        who: 'firefighter',
        mood: 'worried',
        say: 'I know you wanted to help. Tell us who is missing, and we will go in and find them.',
      },
    },
  },
  scenes: {
    f_ramp: {
      time: 'Wednesday · 8:00 AM',
      status: { k: 'text', t: 'Normal school day', s: 'Fire drill at 9:00', tone: 'info' },
      title: 'Boxes on the ramp',
      text: [
        'Wednesday morning. Boxes for the school program are piled on the ramp near your classroom.',
        { who: 'tonton', mood: 'happy', say: 'We can jump over them! Watch me!' },
        { who: 'isay', mood: 'worried', say: 'You can, but my wheelchair can’t.' },
      ],
      choices: [
        {
          label: 'Help move the boxes off the ramp.',
          say: 'Let’s clear the ramp, so everyone can get out.',
          kind: 'good',
          flag: 'clear',
          head: 'The way is clear!',
          result: [
            'You and Tonton carry the boxes away, and Ma’am Joy helps with the big ones.',
            { who: 'isay', mood: 'happy', say: 'Thank you! Now I can get out fast, too.' },
          ],
          tip: 'Keep doors, hallways and ramps clear. In a fire, everyone needs a quick way out, and people who use wheelchairs need the ramp.',
          next: 'f_smell',
        },
        {
          label: 'Leave the boxes there and jump over them, too.',
          say: 'My turn! Here I go!',
          mood: 'happy',
          kind: 'bad',
          head: 'That’s a way out!',
          result: [
            { who: 'isay', mood: 'worried', say: 'How will I get out if there’s a fire?' },
            { who: 'teacher', mood: 'worried', say: 'Careful, please! We’ll have to move those boxes later.' },
          ],
          tip: 'Keep doors, hallways and ramps clear. In a fire, everyone needs a quick way out, and people who use wheelchairs need the ramp.',
          next: 'f_smell',
        },
      ],
    },
    f_smell: {
      time: 'Wednesday · 10:10 AM',
      status: { k: 'text', t: 'In the hallway', s: 'Near the storeroom', tone: 'info' },
      title: 'Smoke under the door',
      text: [
        'You and Isay are going to the library. Something smells like burning plastic.',
        'Gray smoke is coming out from under the storeroom door!',
        { who: 'isay', mood: 'worried', say: 'Is something burning in there? What should we do?' },
      ],
      choices: [
        {
          label: 'Keep the door closed and tell Ma’am Joy right away.',
          say: 'Don’t open it! Let’s tell Ma’am Joy, quick!',
          mood: 'worried',
          kind: 'good',
          head: 'Quick and smart!',
          result: [
            { who: 'teacher', mood: 'shock', say: 'Smoke? Good job telling me! I’ll ring the fire bell right now.' },
          ],
          tip: 'If smoke comes from under a door, don’t open it. Tell the nearest grown-up right away, so everyone can get out early.',
          next: 'f_bell',
        },
        {
          label: 'Open the storeroom door to see what it is.',
          say: 'Let me look inside!',
          kind: 'bad',
          head: 'Keep it closed!',
          result: [
            'You pull the door open. Hot, dark smoke puffs out at you!',
            { sfx: 'COUGH! COUGH!' },
            { who: 'teacher', mood: 'shock', say: 'Close it! Get away from there!' },
            'Ma’am Joy shuts the door and runs to ring the fire bell.',
          ],
          tip: 'If smoke comes from under a door, don’t open it. Tell the nearest grown-up right away, so everyone can get out early.',
          next: 'f_bell',
        },
      ],
    },
    f_bell: {
      time: 'Wednesday · 10:12 AM',
      status: { k: 'text', t: 'Fire bell!', s: 'It keeps ringing', tone: 'alarm' },
      title: 'Just a drill?',
      text: [
        { sfx: 'RIIING!' },
        'The fire bell rings and rings. Your class already had a fire drill this morning.',
        { who: 'tonton', say: 'Another drill? But I’m almost done with my drawing!' },
        { who: 'teacher', mood: 'worried', say: 'Leave everything, class! Line up at the door now.' },
      ],
      choices: [
        {
          label: 'Leave your things and line up right away.',
          say: 'Leave it, Tonton. Let’s line up!',
          kind: 'good',
          head: 'No time to waste!',
          result: [{ who: 'teacher', mood: 'happy', say: 'Very good. Walk, don’t run. Stay together.' }],
          tip: 'When the fire bell rings, stop what you are doing and line up, even if you think it’s only a drill. Leave your things behind.',
          next: 'f_last',
        },
        {
          label: 'Pack your bag first, and Tonton’s drawing, too.',
          say: 'Wait, let me pack our things!',
          mood: 'worried',
          kind: 'bad',
          head: 'Things can wait!',
          result: [
            'The line starts to move without you. The smoke smells stronger.',
            { who: 'teacher', mood: 'shock', say: 'Leave those bags! Come with us, now!' },
          ],
          tip: 'When the fire bell rings, stop what you are doing and line up, even if you think it’s only a drill. Leave your things behind.',
          next: 'f_last',
        },
      ],
    },
    f_last: {
      time: 'Wednesday · 10:13 AM',
      status: { k: 'text', t: 'Fire!', s: 'In the storeroom', tone: 'alarm' },
      title: 'The last one out',
      text: [
        'Your class walks out in a line. You are the last one in the room.',
        'Smoke is starting to drift past the windows.',
        { who: 'you', mood: 'worried', think: 'The door is still wide open…' },
      ],
      choices: [
        {
          label: 'Close the door behind you, but don’t lock it.',
          say: 'Everyone’s out, Ma’am! I’m closing the door.',
          kind: 'good',
          head: 'Smart move!',
          result: [{ who: 'teacher', mood: 'happy', say: 'Good thinking! A closed door slows the smoke down.' }],
          tip: 'When everyone is out of a room, close the door, but don’t lock it. A closed door slows down fire and smoke.',
          next: 'f_way',
        },
        {
          label: 'Leave it open and run after your class.',
          say: 'Wait for me!',
          mood: 'shock',
          kind: 'bad',
          head: 'Close it next time!',
          result: [
            'Smoke rolls through the open door and into your classroom.',
            {
              who: 'teacher',
              mood: 'worried',
              say: 'An open door lets the smoke spread. Stay with us, and don’t run!',
            },
          ],
          tip: 'When everyone is out of a room, close the door, but don’t lock it. A closed door slows down fire and smoke.',
          next: 'f_way',
        },
      ],
    },
    f_way: {
      time: 'Wednesday · 10:14 AM',
      status: { k: 'text', t: 'Fire!', s: 'Smoke in the hallway', tone: 'alarm' },
      title: 'Which way out?',
      text: (s) => [
        'Thick smoke fills the left side of the hallway, the way you always go.',
        s.flags.clear
          ? 'The ramp is on the other side, and nothing blocks it. Isay is already rolling down.'
          : 'The ramp is on the other side, but boxes still block it. Ma’am Joy pushes them away so Isay can pass.',
        { who: 'tonton', mood: 'shock', say: 'That’s our way out! Let’s run through the smoke!' },
      ],
      choices: [
        {
          label: 'Turn around and go out by the ramp.',
          say: 'Not through the smoke! This way, to the ramp!',
          mood: 'worried',
          kind: 'good',
          head: 'Two ways out!',
          result: [
            'Your class walks down the ramp, one by one, and out to the field.',
            { who: 'isay', mood: 'happy', say: 'Over here! The air is clean on the field.' },
          ],
          tip: 'Always know two ways out. If there is smoke one way, use the other. If you must go through smoke, get down low and crawl.',
          next: 'f_count',
        },
        {
          label: 'Hold your breath and run through the smoke.',
          say: 'Hold your breath! Run!',
          mood: 'shock',
          kind: 'bad',
          head: 'Not through smoke!',
          result: [
            { sfx: 'COUGH! COUGH!' },
            'You can’t see anything, and your eyes sting. You drop down low, where the air is clearer.',
            { who: 'teacher', mood: 'shock', say: 'Stay low and follow my voice! Come back this way!' },
          ],
          tip: 'Always know two ways out. If there is smoke one way, use the other. If you must go through smoke, get down low and crawl.',
          next: 'f_count',
        },
      ],
    },
    f_count: {
      time: 'Wednesday · 10:20 AM',
      status: { k: 'text', t: 'Head count', s: 'On the school field', tone: 'info' },
      title: 'Someone is missing',
      text: [
        'The fire trucks arrive. On the field, Ma’am Joy counts your class.',
        { who: 'teacher', mood: 'worried', say: 'Twenty-nine, thirty… One is missing. Who isn’t here?' },
        { who: 'you', mood: 'worried', think: 'Tonton! He was right behind me. Did he go back for his drawing?' },
      ],
      choices: [
        {
          label: 'Tell Ma’am Joy that Tonton may have gone back.',
          say: 'It’s Tonton, Ma’am! I think he went back for his drawing!',
          mood: 'worried',
          kind: 'good',
          head: 'You helped find him!',
          result: [
            {
              who: 'teacher',
              mood: 'worried',
              say: 'Thank you. I’ll tell the firefighters where to look. Stay here with Isay.',
            },
            'Soon, a firefighter walks out with Tonton. He is coughing, but he is okay.',
          ],
          tip: 'If someone is missing, tell your teacher right away and say where they might be. Firefighters have the gear to go in and find them.',
          next: 'f_roll',
        },
        {
          label: 'Run back inside to find Tonton yourself.',
          say: 'I know where he is! I’ll get him!',
          mood: 'shock',
          kind: 'bad',
          flag: 'back',
          head: 'Never go back in!',
          result: [
            'You run toward the hallway. Dark smoke rolls out, and you can’t see the door.',
            { sfx: 'COUGH! COUGH!' },
            { who: 'firefighter', mood: 'shock', say: 'Stop! Go back to your class. We’ll get him!' },
            'You wait with Ma’am Joy. Soon, a firefighter brings Tonton out safely.',
          ],
          tip: 'Once you are out, stay out. Never go back for a friend or for your things. Tell your teacher or a firefighter who is missing.',
          next: 'f_roll',
        },
      ],
    },
    f_roll: {
      time: 'Friday · 9:00 AM',
      status: { k: 'text', t: 'Fire safety lesson', s: 'With the firefighters', tone: 'ok' },
      title: 'Stop, drop and roll',
      text: [
        'Two days later, the firefighters visit your class on the field.',
        {
          who: 'firefighter',
          say: 'You all did your best on Wednesday. Now, what should you do if your clothes catch fire?',
        },
        { who: 'tonton', mood: 'happy', say: 'Run to the faucet, super fast!' },
      ],
      choices: [
        {
          label: 'Show them how to stop, drop, cover your face and roll.',
          say: 'Don’t run! Stop, drop and roll, like this!',
          mood: 'happy',
          kind: 'good',
          head: 'Perfect roll!',
          result: [
            'You drop to the mat, cover your face, and roll over and over.',
            {
              who: 'firefighter',
              mood: 'happy',
              say: 'Excellent! Rolling puts the flames out. Everyone, let’s try it!',
            },
          ],
          tip: 'If your clothes catch fire, don’t run. Stop, drop to the ground, cover your face, and roll until the fire is out.',
          next: 'END',
        },
        {
          label: 'Agree with Tonton and race him to the faucet.',
          say: 'Yes! Race you there!',
          mood: 'happy',
          kind: 'bad',
          head: 'Running feeds the fire!',
          result: [
            { who: 'firefighter', mood: 'worried', say: 'Wait! Running gives the fire more air, so it grows.' },
            'The firefighter shows everyone how to stop, drop and roll.',
          ],
          tip: 'If your clothes catch fire, don’t run. Stop, drop to the ground, cover your face, and roll until the fire is out.',
          next: 'END',
        },
      ],
    },
  },
};

export default STORY;
