// @title The Big Shake at home
// @brand The Big Shake
/* Story: a strong earthquake hits at dinner time, then a dark house, a gas smell, a false message and a cracked wall.
     Written for the standalone edition on December 22, 2026. Strapping tall furniture, Duck, Cover and Hold, staying seated if you cannot get down,
     shoes for broken glass, leaving when there is a gas smell and staying out of a damaged house follow PHIVOLCS, MMDA, CDC and Ready.gov advice.
     PHIVOLCS says no one can predict the exact time of an earthquake. On its intensity scale, tall furniture falls at Intensity VII. */
const STORY = {
  id: 'quake-home',
  hazard: 'earthquake',
  heading: 'Ready for the Big Shake at home?',
  intro:
    'It’s a quiet Saturday at home, until the whole house starts to shake at dinner. Talk with your family, make choices, and see what happens. Safe choices earn <b>safety stars</b>, and there are <b>4 endings</b> to find.',
  storageKey: 'bigshake-home-endings-v1',
  radioLabel: 'Radio · PHIVOLCS update',
  cast: ['mama', 'papa', 'lola', 'migo', 'tonton', 'tanod', 'radio'],
  grownups:
    'For grown-ups: made for kids about 7 to 12 years old. Play together, then strap down tall furniture and pick a family meeting place. The family and the earthquake in this story are made up.',
  start: 'h_strap',
  startChip: 'Saturday morning',
  endChip: 'Sunday · 9:00 AM',
  endStatus: { k: 'text', t: 'House checked', s: 'Aftershocks may still happen', tone: 'ok' },
  special: { flag: 'spark', ending: 'spark' },
  endings: {
    hero: {
      name: 'Shake Smart Hero',
      text: 'You helped make your house safer, kept your family together and stayed calm through a strong earthquake.',
      line: {
        who: 'papa',
        mood: 'happy',
        say: 'You helped us get ready, and you kept us all safe. I’m so proud of you, anak!',
      },
    },
    safe: {
      name: 'Safe in the Open',
      text: 'Your family is safe. A few choices were risky, but you learned from them. You’re almost a Shake Smart Hero!',
      line: {
        who: 'mama',
        mood: 'happy',
        say: 'We’re all together, and that’s what matters most. Let’s practice our plan every month.',
      },
    },
    lucky: {
      name: 'Shaky Night',
      text: 'Everyone is okay, but some choices could have gotten someone hurt. Play again and look for the safer path!',
      line: {
        who: 'lola',
        mood: 'worried',
        say: 'We were lucky this time, apo. Let’s get ready before the ground shakes again.',
      },
    },
    spark: {
      name: 'One Spark Away',
      color: '#6656C4',
      icon: 'flame',
      text: 'You reached for a switch while the kitchen smelled of gas. One tiny spark can start a fire. Go outside first, and tell a grown-up.',
      line: {
        who: 'papa',
        mood: 'worried',
        say: 'If you smell gas, leave the switch alone and call me. I’ll close the tank.',
      },
    },
  },
  scenes: {
    h_strap: {
      time: 'Saturday · 10:00 AM',
      status: { k: 'text', t: 'At home', s: 'Saturday morning', tone: 'info' },
      title: 'The tall cabinet',
      text: [
        'Saturday morning. Papa is holding a drill and a long, strong strap.',
        {
          who: 'papa',
          say: 'Anak, this cabinet is tall and heavy. If the ground shakes hard, it could fall on someone.',
        },
        { who: 'migo', mood: 'happy', say: '{sib}, look! I’m building a tower right here!' },
        { who: 'you', think: 'Migo always plays in front of that cabinet…' },
      ],
      choices: [
        {
          label: 'Help Papa strap the cabinet to the wall now.',
          say: 'Let’s do it now, Pa. Migo plays right there.',
          kind: 'good',
          flag: 'strap',
          head: 'Strong and steady!',
          result: [
            'You hold the strap while Papa screws it to the wall.',
            { who: 'papa', mood: 'happy', say: 'There! Now it can’t tip over. Thank you, anak.' },
          ],
          tip: 'Tall cabinets and shelves can fall in an earthquake. Ask a grown-up to strap them to the wall, and keep heavy things down low.',
          next: 'h_meet',
        },
        {
          label: 'Build the tower with Migo and fix the cabinet another day.',
          say: 'Later, Pa! Let’s make it taller, Migo!',
          mood: 'happy',
          kind: 'bad',
          head: 'Don’t wait too long!',
          result: [
            { who: 'papa', say: 'All right, but let’s not forget. Earthquakes come without warning.' },
            'The strap goes back into the toolbox.',
          ],
          tip: 'Tall cabinets and shelves can fall in an earthquake. Ask a grown-up to strap them to the wall, and keep heavy things down low.',
          next: 'h_meet',
        },
      ],
    },
    h_meet: {
      time: 'Saturday · 11:00 AM',
      status: { k: 'text', t: 'At home', s: 'Making a family plan', tone: 'info' },
      title: 'Where do we meet?',
      text: [
        'Mama draws a map of your house and your street.',
        {
          who: 'mama',
          say: 'If a strong earthquake hits, we go out after the shaking stops. Where should we all meet?',
        },
        { who: 'lola', say: 'Somewhere nothing can fall on us, apo.' },
      ],
      choices: [
        {
          label: 'The open lot across the street, away from walls and wires.',
          say: 'The open lot! There’s nothing above it that can fall.',
          kind: 'good',
          flag: 'plan',
          head: 'That’s our spot!',
          result: [
            { who: 'mama', mood: 'happy', say: 'Perfect! Everyone, remember: we meet at the open lot.' },
            'You draw a big star on the map.',
          ],
          tip: 'Pick a family meeting place in the open, away from buildings, walls, trees and electric wires. Make sure everyone in the family knows it.',
          next: 'h_shake',
        },
        {
          label: 'Under the electric post, because it has a bright light.',
          say: 'By the electric post! It’s bright there at night.',
          kind: 'bad',
          head: 'Look up!',
          result: [
            { who: 'lola', mood: 'worried', say: 'Look up, apo. That post and those wires could fall.' },
            { who: 'mama', say: 'Let’s think of a safer place tomorrow.' },
          ],
          tip: 'Pick a family meeting place in the open, away from buildings, walls, trees and electric wires. Make sure everyone in the family knows it.',
          next: 'h_shake',
        },
      ],
    },
    h_shake: {
      time: 'Saturday · 7:20 PM',
      status: { k: 'text', t: 'Earthquake!', s: 'Intensity VII · Destructive', tone: 'alarm' },
      title: 'The house shakes!',
      text: (s) => [
        { sfx: 'RUMBLE!' },
        'You are eating dinner when the whole house starts to shake. The plates rattle, and the lamp swings.',
        s.flags.strap ? 'The tall cabinet shakes hard, but the strap holds it to the wall.' : null,
        s.flags.strap ? null : { sfx: 'CRASH!' },
        s.flags.strap ? null : 'The tall cabinet falls, right where Migo was playing this morning!',
        { who: 'migo', mood: 'shock', say: '{sib}! Let’s run outside!' },
      ],
      choices: [
        {
          label: 'Get under the table, cover your head and hold on.',
          say: 'Under the table, Migo! Cover your head and hold on!',
          mood: 'worried',
          kind: 'good',
          head: 'Duck, cover and hold!',
          result: [
            'You and Migo crouch under the sturdy table and hold on to its legs.',
            { who: 'mama', mood: 'worried', say: 'Lola, stay in your chair and cover your head!' },
            'After about a minute, the shaking stops.',
          ],
          tip: 'When the ground shakes, Duck, Cover and Hold under a sturdy table. Anyone who can’t get down should stay seated and cover their head.',
          next: 'h_glass',
        },
        {
          label: 'Run out the front door with Migo.',
          say: 'Come on, Migo, run!',
          mood: 'shock',
          kind: 'bad',
          head: 'Too risky!',
          result: [
            'You stumble as the floor moves. A picture frame falls off the wall in front of you!',
            { who: 'papa', mood: 'shock', say: 'Get down! Cover your heads!' },
            'You crouch by the wall and cover your heads until the shaking stops.',
          ],
          tip: 'Don’t run while the ground is shaking. You could fall, or something could hit you. Duck, Cover and Hold, and go out only after it stops.',
          next: 'h_glass',
        },
      ],
    },
    h_glass: {
      time: 'Saturday · 7:22 PM',
      status: { k: 'text', t: 'Shaking stopped', s: 'No electricity', tone: 'info' },
      title: 'Glass on the floor',
      text: [
        'The shaking stops. The lights are out, and it’s very quiet.',
        {
          who: 'papa',
          mood: 'worried',
          say: 'Is everyone okay? Let’s go outside, slowly. The ground may shake again.',
        },
        'Something crunches. Broken plates and glasses cover the floor!',
        { who: 'migo', mood: 'worried', say: 'I want to go out now!' },
      ],
      choices: [
        {
          label: 'Put on your slippers and light the way with a flashlight.',
          say: 'Wait, Migo! Slippers first. I’ll light the way.',
          kind: 'good',
          head: 'Watch your step!',
          result: [
            'The light shines on pieces of glass near the door. You all walk around them.',
            { who: 'mama', mood: 'happy', say: 'Good thinking! Nobody got cut.' },
          ],
          tip: 'After an earthquake, broken glass can cover the floor. Put on slippers or shoes, and keep a flashlight where you can reach it.',
          next: 'h_gas',
        },
        {
          label: 'Run to the door in your bare feet.',
          say: 'Me too! Let’s go!',
          mood: 'worried',
          kind: 'bad',
          head: 'Slippers first!',
          result: [
            { sfx: 'OUCH!' },
            'You step on a small piece of glass. Papa lifts you up and carries you.',
            { who: 'mama', mood: 'worried', say: 'We’ll clean that cut as soon as we’re outside, anak.' },
          ],
          tip: 'After an earthquake, broken glass can cover the floor. Put on slippers or shoes, and keep a flashlight where you can reach it.',
          next: 'h_gas',
        },
      ],
    },
    h_gas: {
      time: 'Saturday · 7:24 PM',
      status: { k: 'text', t: 'Be careful!', s: 'A strong smell', tone: 'alarm' },
      title: 'That smell',
      text: [
        'You pass the dark kitchen on the way out. Something smells very strong.',
        { who: 'you', mood: 'worried', think: 'It smells like gas! The tank is right beside the stove…' },
        { who: 'migo', say: 'It’s so dark here, {sib}. Turn on the light!' },
      ],
      choices: [
        {
          label: 'Tell Papa right away, and don’t touch any switch.',
          say: 'Pa, I smell gas! Nobody touch the light!',
          mood: 'worried',
          kind: 'good',
          head: 'You kept us all safe!',
          result: [
            { who: 'papa', mood: 'worried', say: 'Good nose, anak! Everyone, go straight out. I’ll close the tank.' },
            'Papa closes the valve, opens a window and follows you outside.',
          ],
          tip: 'If you smell gas, don’t touch a light switch, a match or a lighter. One tiny spark can start a fire. Go outside and tell a grown-up right away.',
          next: 'h_rumor',
        },
        {
          label: 'Try the light switch so you can see better.',
          say: 'Okay, I’ll try the switch.',
          kind: 'bad',
          flag: 'spark',
          head: 'Stop! No sparks!',
          result: [
            'You reach for the switch.',
            { who: 'papa', mood: 'shock', say: 'Don’t touch that! I smell gas!' },
            'Papa pulls your hand back just in time. He closes the tank, and you all hurry out.',
          ],
          tip: 'If you smell gas, don’t touch a light switch, a match or a lighter. One tiny spark can start a fire. Go outside and tell a grown-up right away.',
          next: 'h_rumor',
        },
      ],
    },
    h_rumor: {
      time: 'Saturday · 9:00 PM',
      status: { k: 'text', t: 'PHIVOLCS update', s: 'Aftershocks expected', tone: 'info' },
      title: 'The scary message',
      text: (s) => [
        s.flags.plan
          ? 'Everyone went straight to the open lot, just as you planned. Your neighbors are here, too.'
          : 'Nobody knew where to meet, so it took a while to find each other. Now you are all at the open lot.',
        { who: 'radio', say: 'PHIVOLCS reports a magnitude 6.8 earthquake. Expect aftershocks in the next few days.' },
        { sfx: 'BZZT!' },
        {
          who: 'tonton',
          via: 'text',
          mood: 'worried',
          say: 'A bigger quake will hit at 10 PM tonight! Send this to everyone!',
        },
      ],
      choices: [
        {
          label: 'Check what PHIVOLCS says before you share it.',
          say: 'Ma, is this true? Let’s check PHIVOLCS first.',
          kind: 'good',
          head: 'Fact checker!',
          result: [
            { who: 'mama', mood: 'happy', say: 'It isn’t true. Nobody can predict the exact time of an earthquake.' },
            'You text Tonton back, and he stops sharing the message.',
          ],
          tip: 'Nobody can predict the exact time of an earthquake. Check PHIVOLCS for real news, and don’t share scary messages that you can’t confirm.',
          next: 'h_crack',
        },
        {
          label: 'Send the message to everyone you know.',
          say: 'Everyone needs to know! I’ll send it now.',
          mood: 'worried',
          kind: 'bad',
          head: 'Stop the rumor!',
          result: [
            'Soon, people on the lot start to cry and pack their things.',
            { who: 'tanod', mood: 'worried', say: 'Please stay calm! That message is fake. PHIVOLCS did not send it.' },
          ],
          tip: 'Nobody can predict the exact time of an earthquake. Check PHIVOLCS for real news, and don’t share scary messages that you can’t confirm.',
          next: 'h_crack',
        },
      ],
    },
    h_crack: {
      time: 'Sunday · 6:30 AM',
      status: { k: 'text', t: 'Stay outside', s: 'House not checked yet', tone: 'info' },
      title: 'Cracks in the wall',
      text: [
        'You all slept outside. In the morning light, you see long cracks in the wall of your house.',
        { who: 'migo', mood: 'worried', say: 'My toy truck is still inside! Can we get it, {sib}? Just for a minute?' },
        { who: 'you', mood: 'worried', think: 'It’s just inside the door. But those cracks look bad…' },
      ],
      choices: [
        {
          label: 'Wait until someone checks if the house is safe.',
          say: 'Not yet, Migo. Someone has to check the house first.',
          kind: 'good',
          head: 'Worth the wait!',
          result: [
            'Soon, an engineer from city hall arrives and checks every wall with Papa.',
            { who: 'papa', mood: 'happy', say: 'She says we can fix it. And look what she found, Migo. Your truck!' },
          ],
          tip: 'Cracked walls can fall in an aftershock. Stay out until an engineer or your barangay says the house is safe.',
          next: 'END',
        },
        {
          label: 'Run in quickly to get the toy truck.',
          say: 'I’ll be fast! Wait here, Migo.',
          kind: 'bad',
          head: 'Get out of there!',
          result: [
            'You step through the door.',
            { sfx: 'RUMBLE!' },
            'An aftershock! Pieces of the wall drop right behind you, and you run back out.',
            { who: 'papa', mood: 'shock', say: 'Never go in there until it’s been checked!' },
          ],
          tip: 'Cracked walls can fall in an aftershock. Stay out until an engineer or your barangay says the house is safe.',
          next: 'END',
        },
      ],
    },
  },
};

export default STORY;
