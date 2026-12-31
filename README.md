# HANDAventures, experimental version

**HANDAventures: Handling Adversities through Interactive Story Game Adventure**

This repository holds the installable version of the newest Handaventures game, version 12.1 of December 23, 2026: six stories told in eleven places, in English, Tagalog and Taglish. On a phone it gets its own icon on the home screen, opens without the browser bar, and plays without internet after the first visit.

The earlier game, with five stories in English, stays in [handaventuresfm](https://github.com/eaadionido4ai-ui/handaventuresfm). Both can be on the same phone. This one is called **HANDA Exp** on the home screen and keeps its own progress.

Subject for code and content validation. Concept by Celine Tatco, Senior Project Associate, UPRI. Developed with AI assistance by Edward Andrew A. Dionido, Science Research Specialist II, UPRI. Code of version 5 validated by: Yoshilyn P. Fujitani.

## The stories

| Story | Emergency | Places |
| --- | --- | --- |
| Bagyong Kulog | Typhoon, with a storm surge by the sea | At home, at school, by the sea |
| Bagyong Agos | Flood | At home, near a creek |
| The Big Shake | Earthquake, with a tsunami by the sea | At home, at school, by the sea |
| The Moving Hill | Landslide | At home, at the foot of a hill |
| Smoke at Night, Smoke at School | Fire | At home, at school |
| Lockdown at School | School lockdown | At school |

Each place is a full story of its own, with four endings.

## Still to be checked

- **The code** written after version 5.
- **The six newer stories**, by someone who works on each hazard: Bagyong Kulog at school and by the sea, The Big Shake at home and by the sea, The Moving Hill, and Smoke at School.
- **The Tagalog and Taglish**, by a Filipino teacher or a fluent speaker. They are AI-assisted drafts.
- **The safety tips**, against the latest advice of PAGASA, PHIVOLCS, the Bureau of Fire Protection and the Department of Education.
- **The game on real phones**, and then with children once a study has its ethics clearance.

The practices taught in this game are basic and are not fully localized to every household and school. For real-time, harmonized plans and emergency response practices, please coordinate with your nearest local government unit (barangay, municipality or city).

## Put it online

GitHub Pages serves these files as they are, for free:

1. Open **Settings**, then **Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Under **Branch**, choose `main`, leave the folder at `/ (root)`, and select **Save**.
4. After a minute or two, the game is at https://eaadionido4ai-ui.github.io/handaventuresfm.exp/

Phones can install the game only from an address that starts with https, not from a file on the phone or from the claude.ai page. Any other web host with https works the same way: copy the files as they are.

## Install it on a phone

Open the address once with internet.

- **Android, in Chrome:** tap **Install** when it is offered, or open the menu (three dots) and choose **Add to Home screen**, then **Install**.
- **iPhone and iPad, in Safari:** tap **Share**, then **Add to Home Screen**.

After that, the icon on the home screen opens the game, with or without internet.

## Updates

To update the game, change the files in `src/`, run `npm run build`, and commit `index.html` and `sw.js` together with your change. An installed copy checks for a new version when it is opened with internet, downloads it in the background, and shows it the next time it is opened. It notices the new version because the build gives `sw.js` a new fingerprint, so never upload a changed `index.html` without its `sw.js`.

## Privacy

No account is needed, and nothing is sent anywhere. The player's name, age range, notebook and endings stay on the device. The button **Forget everything on this device**, in About, erases them. The offline copy keeps only the game's own files.

The game has no backend and no database. It is static files only, and `index.html` carries a Content Security Policy (`connect-src 'none'`) that makes the browser refuse any request the game's code tries to send. Progress is one `localStorage` entry, `handaventures-exp:v1`.

On iPhone and iPad, the copy on the home screen keeps its own progress, separate from Safari's.

## Sharing one web address with other games

Every game that this account puts on GitHub Pages is on `eaadionido4ai-ui.github.io`, and a browser treats them all as one site. Three names keep this game apart from the others:

| What | Name in this game | Where it is set |
| --- | --- | --- |
| The app on the home screen | `/handaventuresfm.exp/` | `id` in `manifest.webmanifest` |
| Saved progress | `handaventures-exp:v1` | `src/js/save.js` |
| Offline copy | starts with `handa-exp-` | `src/sw.template.js` |

A new game on this account needs its own three names, and its `sw.js` should delete only the offline copies it made itself.

## Work on the code

You need Node.js 20 or newer.

```
npm ci            install the tools and three.js
npm run build     make index.html and sw.js from src/
npm run check     check that index.html and sw.js match src/
npm test          play every path of every story, and check the three languages and the save file
npm run lint      look for mistakes
npm run format    tidy the code
```

To try a build, serve the folder, for example with `npx serve`, and open the address it shows.

| In `src/` | What it holds |
| --- | --- |
| `stories/` | The words, choices, safety tips and endings, in English |
| `lang/` | Every English line beside its Tagalog and its Taglish. `ui.js` has the words of the screens |
| `js/main.js` | The flow of the game: the covers, playing a story, chapters, settings, input |
| `js/list.js` | The six stories and their places |
| `js/rules.js` | Scoring, and where each choice leads |
| `js/own.js` | Matching of a move that the player types |
| `js/save.js` | What the game remembers on the device |
| `js/credits.js` | The version, the disclaimer, and the list of reviews shown in About |
| `js/film-*.js` | How each scene is acted out: who stands where, camera shots, sounds |
| `js/ui.js`, `js/tour.js`, `js/lang.js` | Balloons, choices, sheets, the app tour, the languages |
| `js/director.js`, `js/stage.js`, `js/camera.js`, `js/audio.js` | The director, the 3D stage, the camera, the sound |
| `js/cast.js`, `js/rig.js`, `js/face.js`, `js/dog.js`, `js/crowd.js` | The people and the dog |
| `js/sets*.js`, `js/school.js`, `js/props.js`, `js/env.js`, `js/water.js`, `js/fire.js`, `js/cars.js` | The places, the props, the weather, water, fire and vehicles |

The English line is how the game finds its translation, so a line that changes in `stories/` must change in `lang/` too. `npm test` lists any line that has lost its Tagalog or Taglish.

Write for ages 7 to 12: short sentences, plain words, nothing rude or scary. Taglish is mostly everyday Tagalog, and an English word stays only where a Filipino home would really say it.

## What is in this repository

- `index.html`: the game, in one file, with the install tags in its head. Made by `npm run build`, so change `src/`, not this file.
- `sw.js`: the offline copy. Also made by `npm run build`, from `src/sw.template.js`.
- `src/`: the source of the game
- `tools/build.mjs`: the build
- `test/`: the tests
- `manifest.webmanifest`: the name, colors and icons that phones use when installing
- `icons/`: app icons for Android, iPhone and browser tabs
- `screenshots/`: pictures for the install screen on Android
- `.nojekyll`: tells GitHub Pages to serve the files as they are

## What is new since version 5.1 in handaventuresfm

- Six more stories, for the places and the hazards listed above.
- English, Tagalog and Taglish. The game asks on the first visit, and the language can be changed at any time.
- A disclaimer in About, before a story starts, and at every ending.
- The question "Where are you?" on the covers that have more than one place.
