// @title Bagyong Kulog by the sea
// @brand Bagyong Kulog
/* Story: a typhoon pushes the sea onto the land. What a storm surge is, staying off the seawall, leaving early with everyone, and a night in the big school in town.
     Written for the standalone edition on December 22, 2026. "Daluyong ng bagyo", asking if the home is at risk, knowing where to go, leaving when told,
     and switching off the power and the gas follow PAGASA. In Tacloban in 2013 the sea rose in about ten minutes and reached many evacuation centers, so the story also teaches going up.
     Nobody is shown caught by the water. */
const STORY = {
  id: 'typhoon-sea',
  hazard: 'typhoon',
  heading: 'Ready for Bagyong Kulog by the sea?',
  intro:
    'Bagyong Kulog is coming, and your house is right beside the sea. This time, the water is as dangerous as the wind. Talk with your family, make choices, and see what happens. Safe choices earn <b>safety stars</b>, and there are <b>4 endings</b> to find.',
  storageKey: 'kulog-sea-endings-v1',
  radioLabel: 'Radio · PAGASA update',
  cast: ['mama', 'papa', 'lola', 'migo', 'tonton', 'tanod', 'radio'],
  grownups:
    'For grown-ups: made for kids about 7 to 12 years old. Water comes in at night in this story, so play it together if your child has lived through a strong typhoon. Bagyong Kulog and the family in this story are made up.',
  start: 'd_word',
  startChip: 'Wednesday afternoon',
  endChip: 'Friday · 4:00 PM',
  endStatus: { k: 'signal', n: 0 },
  special: { flag: 'wait', ending: 'wait' },
  endings: {
    hero: {
      name: 'Storm Surge Smart Hero',
      text: 'You learned what a storm surge is, left early with your whole family and stayed safe all night.',
      line: {
        who: 'mama',
        mood: 'happy',
        say: 'You asked good questions, and you helped us leave early. I’m so proud of you, anak!',
      },
    },
    safe: {
      name: 'Safe from the Sea',
      text: 'Your whole family is safe. A few choices were risky, but you learned from them. You’re almost a Storm Surge Smart Hero!',
      line: {
        who: 'papa',
        mood: 'happy',
        say: 'The house needs some fixing, but we’re all together. That’s what matters.',
      },
    },
    lucky: {
      name: 'Soaked but Safe',
      text: 'Everyone is okay, but some choices could have gotten someone hurt. Play again and look for the safer path!',
      line: {
        who: 'lola',
        mood: 'worried',
        say: 'We were lucky this time, apo. Next time, let’s leave long before the sea rises.',
      },
    },
    wait: {
      name: 'Almost Too Late',
      color: '#6656C4',
      icon: 'wave',
      text: 'You waited until the sea was at your door. In a storm surge, the water can rise in minutes. Leave early, while the road is still clear!',
      line: { who: 'tanod', mood: 'worried', say: 'Next time, let’s go as soon as the barangay tells us to. Okay?' },
    },
  },
  scenes: {
    d_word: {
      time: 'Wednesday · 4:00 PM',
      status: { k: 'signal', n: 1 },
      title: 'A big new word',
      text: [
        'Gray clouds are rolling in over the sea. You listen to the radio with your family.',
        {
          who: 'radio',
          say: 'Bagyong Kulog may arrive tomorrow night. PAGASA warns of a storm surge of up to 3 meters along the coast.',
        },
        { who: 'migo', say: 'Storm surge? What’s that, {sib}?' },
        { who: 'you', think: 'I’m not sure. Is it just big waves?' },
      ],
      choices: [
        {
          label: 'Ask Mama what a storm surge is and if it can reach your house.',
          say: 'Ma, what’s a storm surge? Can it reach our house?',
          kind: 'good',
          flag: 'know',
          head: 'Great question!',
          result: [
            {
              who: 'mama',
              say: 'It’s also called daluyong. The typhoon pushes the sea onto the land. Three meters is higher than our door!',
            },
            'Mama finds your house on the barangay map. It’s in the red part, so you plan to leave early.',
          ],
          tip: 'In a storm surge, a typhoon pushes the sea onto the land. Ask your barangay if it can reach your home, and plan where to go.',
          next: 'd_wall',
        },
        {
          label: 'Tell Migo it’s only big waves and go back to your game.',
          say: 'It’s just big waves, Migo. We see waves every day.',
          kind: 'bad',
          head: 'It’s more than waves!',
          result: [
            {
              who: 'lola',
              mood: 'worried',
              say: 'No, apo. The whole sea can rise and come into the house. I’ve seen it happen.',
            },
            'Mama opens the barangay map. Your house is in the red part.',
          ],
          tip: 'In a storm surge, a typhoon pushes the sea onto the land. Ask your barangay if it can reach your home, and plan where to go.',
          next: 'd_wall',
        },
      ],
    },
    d_wall: {
      time: 'Thursday · 8:00 AM',
      status: { k: 'signal', n: 2 },
      title: 'Waves at the seawall',
      text: [
        'The wind is strong now. Papa and the neighbors pull the boats far from the water.',
        { who: 'tonton', mood: 'happy', say: 'The waves are jumping over the seawall! Let’s go take a video!' },
        { who: 'mama', say: 'Anak, can you help me pack the Go Bag?' },
      ],
      choices: [
        {
          label: 'Stay away from the sea and help Mama pack.',
          say: 'No, Tonton. It’s not safe there. Come help us pack!',
          kind: 'good',
          head: 'Ready to go!',
          result: [
            'You pack water, food, medicine and a flashlight. The family papers go in a plastic bag.',
            { who: 'mama', mood: 'happy', say: 'All set! Now we can leave anytime.' },
          ],
          tip: 'Before a typhoon, stay away from the seawall and the beach. A big wave can pull you into the sea. Pack your Go Bag, and keep papers dry.',
          next: 'd_leave',
        },
        {
          label: 'Go to the seawall with Tonton and take a video.',
          say: 'Okay, but just one video!',
          mood: 'happy',
          kind: 'bad',
          head: 'Get back from there!',
          result: [
            { sfx: 'SPLASH!' },
            'A big wave jumps over the wall and soaks you both from head to toe.',
            { who: 'papa', mood: 'shock', say: 'Get back here! The sea can pull you in!' },
          ],
          tip: 'Before a typhoon, stay away from the seawall and the beach. A big wave can pull you into the sea. Pack your Go Bag, and keep papers dry.',
          next: 'd_leave',
        },
      ],
    },
    d_leave: {
      time: 'Thursday · 3:00 PM',
      status: { k: 'signal', n: 3 },
      title: 'Time to leave?',
      text: [
        { sfx: 'KNOCK! KNOCK!' },
        {
          who: 'tanod',
          say: 'Storm surge warning! Please go to the big school in town now, while the road is still clear.',
        },
        'You look outside. The rain is light, and the road is clear.',
        { who: 'migo', say: 'It isn’t even raining hard, {sib}. Can’t we stay home?' },
      ],
      choices: [
        {
          label: 'Leave now, while the road is still clear.',
          say: 'Let’s go now, Migo. The sea won’t wait for us.',
          kind: 'good',
          head: 'Right on time!',
          result: [
            'Papa turns off the power and the gas tank. You put on your raincoats and walk to the rescue truck.',
            { who: 'tanod', mood: 'happy', say: 'Thank you for leaving early! Now we can help the others, too.' },
          ],
          tip: 'Leave when your barangay tells you to, even if the rain is still light. In a storm surge, the sea can rise very high in just minutes.',
          next: 'd_papa',
        },
        {
          label: 'Wait at home and leave when the water comes.',
          say: 'Let’s wait a little. We’ll go when the water comes.',
          kind: 'bad',
          flag: 'wait',
          head: 'Don’t wait for the water!',
          result: [
            'An hour later, seawater rushes over the road and up to your door!',
            { who: 'tanod', mood: 'shock', say: 'Hold on to the rope, everyone! Stay close to me!' },
            'It’s a hard walk, but you all reach the rescue truck.',
          ],
          tip: 'Leave when your barangay tells you to, even if the rain is still light. In a storm surge, the sea can rise very high in just minutes.',
          next: 'd_papa',
        },
      ],
    },
    d_papa: {
      time: 'Thursday · 4:30 PM',
      status: { k: 'signal', n: 3 },
      title: 'One more seat',
      text: [
        'Everyone is on the truck now. Everyone but Papa.',
        { who: 'papa', mood: 'worried', say: 'Go ahead without me. I’ll stay and guard the house and the boat.' },
        { who: 'mama', mood: 'worried', say: 'But the sea may come in tonight!' },
        { who: 'you', mood: 'worried', think: 'I don’t want to leave Papa here…' },
      ],
      choices: [
        {
          label: 'Ask Papa to come. People matter more than things.',
          say: 'Please come with us, Pa! We can get a new boat, but we only have one Papa!',
          mood: 'worried',
          kind: 'good',
          flag: 'papa',
          head: 'Nobody left behind!',
          result: [
            'Papa looks at the boat. Then he looks at you, and he climbs up.',
            { who: 'papa', mood: 'happy', say: 'You’re right, anak. A boat is only a boat.' },
          ],
          tip: 'Nobody should stay behind to guard a house or a boat. Things can be fixed or replaced, but people can’t.',
          next: 'd_hall',
        },
        {
          label: 'Let Papa stay, because the boat is important.',
          say: 'Okay, Pa. Please take care of the boat.',
          kind: 'bad',
          head: 'Nobody stays behind!',
          result: [
            { who: 'tanod', mood: 'worried', say: 'I’m sorry, sir, but nobody can stay here. It’s too dangerous.' },
            'Mama holds out her hand. Papa takes it and climbs up beside her.',
          ],
          tip: 'Nobody should stay behind to guard a house or a boat. Things can be fixed or replaced, but people can’t.',
          next: 'd_hall',
        },
      ],
    },
    d_hall: {
      time: 'Thursday · 8:00 PM',
      status: { k: 'signal', n: 4 },
      title: 'The dark hallway',
      text: [
        'The school is full of families. Your mat is in a corner of a classroom, beside Tonton’s family.',
        { sfx: 'WHOOSH!' },
        'You need to go to the restroom. It’s at the end of a long, dark hallway.',
        { who: 'you', think: 'Mama looks so tired. Should I wake her up?' },
      ],
      choices: [
        {
          label: 'Wake Mama and ask her to go with you.',
          say: 'Ma, I need to go to the restroom. Can you come with me?',
          kind: 'good',
          head: 'Smart move!',
          result: [
            { who: 'mama', mood: 'happy', say: 'Of course, anak. I’m glad you woke me up.' },
            'You walk together with a flashlight. The floor is wet, so you go slowly.',
          ],
          tip: 'In an evacuation center, don’t go anywhere alone. Tell your family or a grown-up you trust, and go together.',
          next: 'd_water',
        },
        {
          label: 'Let her sleep and go by yourself in the dark.',
          say: 'I can do this by myself.',
          kind: 'bad',
          head: 'Don’t go alone!',
          result: [
            'You turn a corner, then another one. All the doors look the same!',
            { who: 'mama', mood: 'worried', say: 'There you are! I woke up, and you were gone!' },
            'Mama hugs you tight and walks back with you.',
          ],
          tip: 'In an evacuation center, don’t go anywhere alone. Tell your family or a grown-up you trust, and go together.',
          next: 'd_water',
        },
      ],
    },
    d_water: {
      time: 'Thursday · 11:00 PM',
      status: { k: 'signal', n: 4 },
      title: 'Water under the door',
      text: [
        'Something cold wakes you up. Water is coming in under the door!',
        { who: 'you', mood: 'shock', think: 'It smells like the sea. It came all the way here!' },
        { who: 'tanod', mood: 'worried', say: 'Everyone, go up to the second floor! Leave your things!' },
        { who: 'migo', mood: 'worried', say: 'But our blankets! And my toy truck!' },
      ],
      choices: [
        {
          label: 'Go up to the second floor right away and help Lola.',
          say: 'Leave them, Migo! Lola, hold my hand!',
          mood: 'worried',
          kind: 'good',
          head: 'Up you go!',
          result: [
            'You all climb the stairs. Soon, everyone is safe and dry on the second floor.',
            { who: 'lola', mood: 'happy', say: 'Thank you, apo. My knees are slow, but you stayed with me.' },
          ],
          tip: 'If water comes into the building, go up to a higher floor right away. Leave your things, and help anyone who is slow.',
          next: 'd_well',
        },
        {
          label: 'Stay and save the bags and blankets first.',
          say: 'Wait! Let’s get our things first!',
          mood: 'worried',
          kind: 'bad',
          head: 'Leave your things!',
          result: [
            'You pick up one bag, then another. The water is already at your knees!',
            { who: 'papa', mood: 'shock', say: 'Drop them, anak! Up the stairs, now!' },
            'You hold Papa’s hand and climb out of the water.',
          ],
          tip: 'If water comes into the building, go up to a higher floor right away. Leave your things, and help anyone who is slow.',
          next: 'd_well',
        },
      ],
    },
    d_well: {
      time: 'Friday · 10:00 AM',
      status: { k: 'signal', n: 0 },
      title: 'The well',
      text: [
        'The barangay says it’s safe to go home. Sand and seaweed are everywhere, but the house is still standing.',
        { who: 'papa', mood: 'happy', say: 'Look! The boat is still here, too!' },
        { who: 'migo', say: 'I’m so thirsty, {sib}! Let’s get water from the well.' },
      ],
      choices: [
        {
          label: 'Drink the bottled water from the Go Bag.',
          say: 'Not from the well, Migo. The sea got into it. Here, drink this.',
          kind: 'good',
          head: 'Good thinking!',
          result: [
            'You and Migo share a bottle of clean water.',
            { who: 'mama', mood: 'happy', say: 'Good thinking, anak. The health worker will test the well first.' },
          ],
          tip: 'After a storm surge, salt water and germs can get into wells. Drink only bottled water until your barangay says the well is safe.',
          next: 'END',
        },
        {
          label: 'Drink from the well, because the water looks clear.',
          say: 'Okay! It looks clean to me.',
          kind: 'bad',
          head: 'Don’t drink that!',
          result: [
            'You take a big sip. Yuck! It’s salty!',
            {
              who: 'mama',
              mood: 'worried',
              say: 'Don’t drink that, anak! The sea got into the well. It may have germs, too.',
            },
            'Later, your tummy hurts, and Mama takes you to the health center.',
          ],
          tip: 'After a storm surge, salt water and germs can get into wells. Drink only bottled water until your barangay says the well is safe.',
          next: 'END',
        },
      ],
    },
  },
};

export default STORY;
