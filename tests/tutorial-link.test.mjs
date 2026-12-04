import test from 'node:test';
import assert from 'node:assert/strict';
import {consumeTutorialLink} from '../public/game/tutorial.js';

function launch(path, type = 'navigate') {
 const url = new URL(path, 'https://farbfeld.test');
 const state = {entry: 1};
 const replacements = [];
 const browser = {
  history: {state, replaceState(keptState, title, href) {
   assert.equal(keptState, state);
   replacements.push(new URL(href));
  }},
  performance: {getEntriesByType: () => [{type}]},
 };
 const topic = consumeTutorialLink(url, browser);
 return {topic, replacements};
}

test('a guide link opens once, including the default chapter and a repeat visit from the website', () => {
 for (const topic of ['', 'schatzsuche']) {
  const link = topic ? '/play?anleitung='+topic : '/play?anleitung';
  const first = launch(link);
  assert.equal(first.topic, topic);
  assert.equal(first.replacements.length, 1);
  assert.equal(first.replacements[0].pathname, '/play');
  assert.equal(first.replacements[0].search, '');
  assert.deepEqual(launch(first.replacements[0], 'reload'), {topic: null, replacements: []});
  assert.equal(launch(link).topic, topic);
 }
});

test('refreshing an old guide URL consumes the flag and preserves other launch options', () => {
 const {topic, replacements} = launch('/play.html?room=ABCD2345&anleitung=minen&direct&anleitung&umzug=1#brett', 'reload');
 assert.equal(topic, null);
 assert.equal(replacements.length, 1);
 const url = replacements[0];
 assert.equal(url.pathname, '/play.html');
 assert.deepEqual([...url.searchParams], [['room', 'ABCD2345'], ['direct', ''], ['umzug', '1']]);
 assert.equal(url.hash, '#brett');
});

test('a normal app launch leaves the history entry alone', () => {
 assert.deepEqual(launch('/play'), {topic: null, replacements: []});
});
