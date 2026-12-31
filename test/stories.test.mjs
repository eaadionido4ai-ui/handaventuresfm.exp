/* Checks every story, in every place it can happen, without opening a browser: no dead ends, no missing scenes,
   no choice without a safety tip, and no story line without its acting, its Tagalog and its Taglish. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DEFAULT_ITEMS, ITEMS } from '../src/js/data.js';
import { both, inStory } from '../src/js/lang.js';
import { ALL, LIST } from '../src/js/list.js';
import { choicesOf, choose, clone, fresh, order, pack, textOf, valid } from '../src/js/rules.js';

const KINDS = ['good', 'meh', 'bad'];

// The words in a line. A line is plain text, something said, thought or sent as a message, or only a sound.
const wordsOf = (line) => (typeof line === 'string' ? line : (line?.say ?? line?.think));

test('there are six stories, told in eleven places', () => {
  assert.equal(LIST.length, 6);
  assert.equal(ALL.length, 11);
  assert.equal(new Set(ALL.map(({ id }) => id)).size, 11);
});

for (const { id, story, film } of ALL) {
  const english = new Set();
  const say = (...lines) => lines.map(wordsOf).forEach((words) => words && english.add(words));

  test(`${id}: can be played to the end, whatever the player picks`, () => {
    const seen = new Set();
    const reached = new Set();
    const visit = (run) => {
      const key = JSON.stringify([run.at, run.path, run.flags, run.bag]);
      if (seen.has(key)) return;
      seen.add(key);
      reached.add(run.at);
      const scene = story.scenes[run.at];
      const shot = film.scenes[run.at];
      assert.ok(scene, `the story has no scene "${run.at}"`);
      assert.ok(shot, `the film has no scene "${run.at}"`);
      const lines = textOf(scene, run);
      assert.ok(lines.length, `${run.at} has no lines`);
      assert.equal(shot.cues.length, lines.length, `${run.at}: a line is not acted`);
      say(scene.title, ...lines);

      const outcomes = [];
      if (scene.type === 'bag') {
        const ids = scene.items ?? DEFAULT_ITEMS;
        const isGood = (itemId) => ITEMS.find((item) => item.id === itemId).kind === 'good';
        // Once with the best things in the bag, and once with the worst.
        const bestFirst = ids.toSorted((a, b) => isGood(b) - isGood(a));
        for (const picks of [bestFirst.slice(0, scene.pick), bestFirst.slice(-scene.pick)]) {
          const after = clone(run);
          outcomes.push([after, pack(after, scene, picks, ITEMS)]);
        }
        say(scene.goodLine, scene.badLine);
      } else {
        const choices = choicesOf(scene, run);
        assert.deepEqual([...order(scene, run)].sort(), [...choices.keys()], `${run.at} loses a choice`);
        assert.ok(
          // Not always a "good" one: without a flashlight in the bag, the brownout has no perfect answer.
          choices.some((choice) => choice.kind !== 'bad'),
          `${run.at} has only unsafe choices`,
        );
        choices.forEach((choice, i) => {
          assert.ok(KINDS.includes(choice.kind), `${run.at}: unknown kind ${choice.kind}`);
          const way = shot.way ? shot.ways[shot.way(choice, i, run)] : shot.ways[i];
          assert.ok(way, `${run.at}: choice ${i} is not acted`);
          assert.equal(
            (way.cues ?? []).length,
            choice.result.length,
            `${run.at}: a result of choice ${i} is not acted`,
          );
          say(choice.label, choice, ...choice.result);
          const after = clone(run);
          outcomes.push([after, choose(after, choice)]);
        });
      }
      for (const [after, { head, tip, next }] of outcomes) {
        assert.ok(tip, `${run.at} has an outcome without a safety tip`);
        say(head, tip);
        if (next !== 'END') visit({ ...after, at: next });
      }
    };
    visit({ ...fresh(story, 'Tala', 'ate'), mix: 1 });
    const missed = Object.keys(story.scenes).filter((at) => !reached.has(at));
    assert.deepEqual(missed, [], 'scenes nobody can reach');
  });

  test(`${id}: has four endings and a valid start`, () => {
    assert.equal(Object.keys(story.endings).length, 4);
    assert.ok(story.endings[story.special.ending]);
    assert.ok(valid(fresh(story, '', 'kuya'), story));
    for (const { name, text, line } of Object.values(story.endings)) say(name, text, line);
  });

  test(`${id}: every line is also in Tagalog and Taglish`, () => {
    inStory(id);
    const names = (text) => (text.match(/\{\w+\}/g) ?? []).sort().join();
    for (const line of english) {
      const others = both(line);
      assert.equal(others.length, 2, `no translation: ${line}`);
      for (const text of others) assert.equal(names(text), names(line), `other names in: ${text}`);
    }
  });
}
