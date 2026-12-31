// @title The Moving Hill
// @brand The Moving Hill
/* Story: three days of rain on a hill behind the house. The signs, a safe way out, leaving at night, a creek that goes quiet, the slide, staying back, and caring for the hill.
     Written for the standalone edition on December 22, 2026. New cracks, leaning trees and fences, and telling the barangay follow the Mines and Geosciences Bureau;
     leaving when told, moving away from the slide, protecting the head and staying away after follow the Quezon City guide; the creek that rises, drops or turns muddy follows IFRC.
     Nobody is shown caught by the mud. */
const STORY = {
  id: 'landslide',
  hazard: 'landslide',
  heading: 'Ready for the Moving Hill?',
  intro:
    'It has been raining for three days, and your house is at the foot of a hill. Something strange is happening to the ground. Talk with your family, make choices, and see what happens. Safe choices earn <b>safety stars</b>, and there are <b>4 endings</b> to find.',
  storageKey: 'movinghill-endings-v1',
  radioLabel: 'Radio · PAGASA update',
  cast: ['papa', 'mama', 'lola', 'migo', 'tonton', 'tanod', 'radio'],
  grownups:
    'For grown-ups: made for kids about 7 to 12 years old. If your home is near a steep hill, play together, then ask your barangay for its landslide map. The family and the landslide in this story are made up.',
  start: 'm_crack',
  startChip: 'Monday afternoon',
  endChip: 'Saturday · 11:00 AM',
  endStatus: { k: 'text', t: 'Planting day', s: 'A safer hill', tone: 'ok' },
  special: { flag: 'sleep', ending: 'sleep' },
  endings: {
    hero: {
      name: 'Landslide Smart Hero',
      text: 'You saw the signs, left early and stayed out of the way of the mud. You helped keep your whole street safe.',
      line: {
        who: 'tanod',
        mood: 'happy',
        say: 'You told us what you saw, and you left early. That kept everyone safe!',
      },
    },
    safe: {
      name: 'Away from the Hill',
      text: 'Your family is safe. A few choices were risky, but you learned from them. You’re almost a Landslide Smart Hero!',
      line: { who: 'papa', mood: 'happy', say: 'We’re all safe, anak. Now we know what the hill was telling us.' },
    },
    lucky: {
      name: 'Mud at the Gate',
      text: 'Everyone is okay, but some choices could have gotten someone hurt. Play again and look for the safer path!',
      line: {
        who: 'lola',
        mood: 'worried',
        say: 'We were lucky this time, apo. Next time, let’s listen to the hill sooner.',
      },
    },
    sleep: {
      name: 'A Night Too Long',
      color: '#6656C4',
      icon: 'hill',
      text: 'You stayed at the foot of the hill after the warning. A landslide can happen at night, while everyone is asleep. Leave early, even if you’re sleepy!',
      line: {
        who: 'mama',
        mood: 'worried',
        say: 'Next time, we sleep where it’s safe. No more waiting until morning.',
      },
    },
  },
  scenes: {
    m_crack: {
      time: 'Monday · 4:30 PM',
      status: { k: 'text', t: 'Heavy rain', s: 'Third day of rain', tone: 'info' },
      title: 'The crack in the ground',
      text: [
        'After three days of rain, it stops for a while. You and Migo play behind the house.',
        { who: 'migo', say: '{sib}, look! There’s a long crack in the ground. It wasn’t here before!' },
        'Near the crack, a tree is leaning. The fence is leaning, too.',
        { who: 'you', mood: 'worried', think: 'That tree was straight last week…' },
      ],
      choices: [
        {
          label: 'Keep away from the crack and tell Papa right away.',
          say: 'Don’t go near it, Migo! Let’s tell Papa!',
          mood: 'worried',
          kind: 'good',
          flag: 'told',
          head: 'Sharp eyes!',
          result: [
            {
              who: 'papa',
              mood: 'worried',
              say: 'That crack is new, and the tree is leaning. I’ll call the barangay now.',
            },
            'Soon, a tanod comes to look. He puts a rope around the place, so nobody gets close.',
          ],
          tip: 'New cracks in the ground, leaning trees or fences, and sudden muddy water are signs that a hill may slide. Stay away, and tell a grown-up.',
          next: 'm_way',
        },
        {
          label: 'Play a jumping game over the crack.',
          say: 'Let’s see who can jump over it!',
          mood: 'happy',
          kind: 'bad',
          head: 'Get away from there!',
          result: [
            'You jump. The soft ground sinks under your foot!',
            { who: 'papa', mood: 'shock', say: 'Get away from there! The ground is moving!' },
            'Papa pulls you back and calls the barangay.',
          ],
          tip: 'New cracks in the ground, leaning trees or fences, and sudden muddy water are signs that a hill may slide. Stay away, and tell a grown-up.',
          next: 'm_way',
        },
      ],
    },
    m_way: {
      time: 'Monday · 6:00 PM',
      status: { k: 'text', t: 'Orange Warning', s: 'Heavy rain', tone: 'alarm' },
      title: 'Two ways out',
      text: [
        { who: 'tanod', say: 'This hill may slide. If we tell you to leave, go to the big school in town.' },
        'Papa opens the map on the table. There are two ways to get there.',
        {
          who: 'papa',
          say: 'The short way follows the creek, right under the hill. The long way is the main road. Which one should we take?',
        },
      ],
      choices: [
        {
          label: 'The long way, because it stays far from the hill and the creek.',
          say: 'The main road, Pa! It’s far from the hill.',
          kind: 'good',
          flag: 'way',
          head: 'Safe beats short!',
          result: [
            { who: 'papa', mood: 'happy', say: 'Right! It’s longer, but it’s much safer.' },
            'You mark the main road on the map. Then you put the Go Bag beside the door.',
          ],
          tip: 'Plan your way out before you need it. Pick one that stays far from steep hills and creeks, even if it takes longer.',
          next: 'm_night',
        },
        {
          label: 'The short way, because it’s faster.',
          say: 'The creek, Pa! It’s much faster.',
          kind: 'bad',
          head: 'Short isn’t always safe!',
          result: [
            {
              who: 'lola',
              mood: 'worried',
              say: 'Not there, apo. If the hill slides, the mud will go down that creek.',
            },
            'Papa marks the main road on the map.',
          ],
          tip: 'Plan your way out before you need it. Pick one that stays far from steep hills and creeks, even if it takes longer.',
          next: 'm_night',
        },
      ],
    },
    m_night: {
      time: 'Monday · 9:00 PM',
      status: { k: 'text', t: 'Red Warning', s: 'Leave now', tone: 'alarm' },
      title: 'So sleepy',
      text: [
        'It’s raining hard again. You and Migo are already in bed.',
        {
          who: 'radio',
          say: 'PAGASA has raised a red rainfall warning. Landslides may happen near steep hills tonight.',
        },
        { who: 'mama', mood: 'worried', say: 'Wake up, kids! The barangay says we have to leave now.' },
        { who: 'migo', say: 'I’m so sleepy, {sib}. Can’t we go in the morning?' },
      ],
      choices: [
        {
          label: 'Get up and leave tonight with your family.',
          say: 'We have to go now, Migo. You can sleep at the school.',
          kind: 'good',
          head: 'Up and out!',
          result: [
            'You put on your boots and raincoats. Mama opens the door, and Papa takes the Go Bag.',
            { who: 'mama', mood: 'happy', say: 'That was fast! Thank you, kids. Let’s take the main road.' },
          ],
          tip: 'When your barangay tells you to leave, go right away. A landslide can happen at night, while people are asleep.',
          next: 'm_creek',
        },
        {
          label: 'Go back to sleep and leave in the morning.',
          say: 'Just let us sleep, Ma. We can go in the morning.',
          kind: 'bad',
          flag: 'sleep',
          head: 'Don’t sleep there!',
          result: [
            'Later that night, a loud crack wakes everyone up.',
            { who: 'papa', mood: 'shock', say: 'The door is stuck! The ground is moving!' },
            'Papa pushes the door open, and you all hurry out into the rain.',
          ],
          tip: 'When your barangay tells you to leave, go right away. A landslide can happen at night, while people are asleep.',
          next: 'm_creek',
        },
      ],
    },
    m_creek: {
      time: 'Monday · 10:00 PM',
      status: { k: 'text', t: 'Red Warning', s: 'On the main road', tone: 'alarm' },
      title: 'The quiet creek',
      text: [
        'You walk along the main road with your neighbors. The creek is just below the road.',
        { who: 'tonton', say: 'That’s strange. It’s raining so hard, but the creek is almost empty!' },
        { who: 'tonton', mood: 'happy', say: 'Let’s climb down and look!' },
      ],
      choices: [
        {
          label: 'Stay away from the creek and tell the tanod.',
          say: 'No, Tonton! Something is blocking the water. Let’s tell the tanod!',
          mood: 'worried',
          kind: 'good',
          head: 'Good warning!',
          result: [
            {
              who: 'tanod',
              mood: 'worried',
              say: 'Mud must be blocking it up there. Everyone, move back from the creek!',
            },
            'You all move back. A minute later, mud and brown water rush down the creek.',
          ],
          tip: 'If a creek suddenly dries up, rises or turns muddy while it rains, mud may be on its way. Move away from it, and tell everyone.',
          next: 'm_slide',
        },
        {
          label: 'Climb down with Tonton to see why it’s empty.',
          say: 'Okay, let’s take a quick look!',
          kind: 'bad',
          head: 'Get out of there!',
          result: [
            'You climb down to the wet stones. Then the ground starts to rumble.',
            { who: 'tanod', mood: 'shock', say: 'Get out of there! Mud is coming!' },
            'He pulls you both up. A moment later, mud and brown water rush down the creek.',
          ],
          tip: 'If a creek suddenly dries up, rises or turns muddy while it rains, mud may be on its way. Move away from it, and tell everyone.',
          next: 'm_slide',
        },
      ],
    },
    m_slide: {
      time: 'Monday · 10:10 PM',
      status: { k: 'text', t: 'Landslide!', s: 'Get out of its way', tone: 'alarm' },
      title: 'The hill moves!',
      text: [
        { sfx: 'CRACK!' },
        'Up on the hill, trees start to break and fall.',
        { sfx: 'RUMBLE!' },
        { who: 'papa', mood: 'shock', say: 'The hill is sliding! Move!' },
      ],
      choices: [
        {
          label: 'Run to the side, out of the way of the mud.',
          say: 'This way! Run to the side!',
          mood: 'shock',
          kind: 'good',
          head: 'Out of its way!',
          result: [
            'You all run to the side, up to high, hard ground.',
            'The mud slides down the hill and stops far from you.',
            { who: 'mama', mood: 'worried', say: 'Is everyone here? One, two, three, four, five… Thank goodness!' },
          ],
          tip: 'If a hill cracks or rumbles, get out of its way. Run to the side and up to higher ground, not straight down. If you can’t get away, curl up and protect your head.',
          next: 'm_road',
        },
        {
          label: 'Run straight down the road, in front of the mud.',
          say: 'Down the road! Run!',
          mood: 'shock',
          kind: 'bad',
          head: 'Not that way!',
          result: [
            'You run down the road, but the rumble gets louder behind you.',
            { who: 'papa', mood: 'shock', say: 'Not that way! Come to the side!' },
            'Papa pulls you up to high, hard ground. The mud slides past, far below.',
          ],
          tip: 'If a hill cracks or rumbles, get out of its way. Run to the side and up to higher ground, not straight down. If you can’t get away, curl up and protect your head.',
          next: 'm_road',
        },
      ],
    },
    m_road: {
      time: 'Tuesday · 7:00 AM',
      status: { k: 'text', t: 'Stay away', s: 'It may slide again', tone: 'alarm' },
      title: 'Mud on the road',
      text: [
        'You slept at the school. In the morning, you see the hill. Mud and rocks cover the end of your street.',
        { who: 'tonton', say: 'My bike is under there! Help me look for it!' },
        { who: 'you', mood: 'worried', think: 'It looks quiet now. But small rocks are still rolling down…' },
      ],
      choices: [
        {
          label: 'Stay behind the rope and let the rescuers work.',
          say: 'No, Tonton. It could slide again. Let’s stay behind the rope.',
          kind: 'good',
          head: 'Safe distance!',
          result: [
            'More rocks roll down, right where Tonton wanted to go.',
            {
              who: 'tanod',
              mood: 'happy',
              say: 'Thank you for staying back, kids. We’ll look for your bike when it’s safe.',
            },
          ],
          tip: 'Stay away from a landslide, even after it stops. More mud and rocks can fall. Let trained rescuers do their work.',
          next: 'm_plant',
        },
        {
          label: 'Climb on the mud and look for the bike.',
          say: 'Okay, let’s find it!',
          kind: 'bad',
          head: 'Get down from there!',
          result: [
            'Your foot sinks deep into the mud, and your boot gets stuck!',
            { who: 'tanod', mood: 'shock', say: 'Get down from there! It can slide again!' },
            'He pulls you out. Your boot stays in the mud.',
          ],
          tip: 'Stay away from a landslide, even after it stops. More mud and rocks can fall. Let trained rescuers do their work.',
          next: 'm_plant',
        },
      ],
    },
    m_plant: {
      time: 'Saturday · 9:00 AM',
      status: { k: 'text', t: 'Planting day', s: 'Sunny again', tone: 'ok' },
      title: 'A safer hill',
      text: [
        'The sun is out. A scientist checked the hill and showed everyone where it’s safe to plant.',
        { who: 'lola', say: 'Roots help hold the soil, apo. Clean canals help, too, because the rain can flow away.' },
        'You look at the canal. It’s full of leaves and plastic.',
        { who: 'tonton', say: 'I’m tired. Let’s just push the trash back in and go play.' },
      ],
      choices: [
        {
          label: 'Clear the canal first, then plant a tree.',
          say: 'Let’s clean it first, Tonton. It’s faster if we do it together!',
          kind: 'good',
          head: 'Bayanihan!',
          result: [
            'You pull out the leaves and plastic, and the water flows again. Then you plant a small tree.',
            { who: 'lola', mood: 'happy', say: 'One day, this little tree will help hold the hill.' },
          ],
          tip: 'Plants help hold the soil, and clean canals carry rain away from a hill. Don’t cut trees on a hill, and don’t throw trash in canals.',
          next: 'END',
        },
        {
          label: 'Push the trash back into the canal and go play.',
          say: 'Good idea. Let’s go play!',
          mood: 'happy',
          kind: 'bad',
          head: 'Keep it clean!',
          result: [
            'The canal gets blocked, and dirty water spills onto the soil.',
            { who: 'lola', mood: 'worried', say: 'Look, apo. Too much water makes the soil heavy and soft.' },
            'You and Tonton go back and pull out all the trash.',
          ],
          tip: 'Plants help hold the soil, and clean canals carry rain away from a hill. Don’t cut trees on a hill, and don’t throw trash in canals.',
          next: 'END',
        },
      ],
    },
  },
};

export default STORY;
