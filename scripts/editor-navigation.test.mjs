// node --test scripts/editor-navigation.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

function reader() {
  const window = Object.assign(new EventTarget(), {
    LORE_CONFIG: {apiBase:''}, LORE_CATALOG: [], LORE_FOLDERS: [], LORE_PEOPLE: [], LORE_ARCHIVE_INDEX: {},
  });
  const location = {href: 'https://reader.example/?show=sample&card=hero'};
  const history = {
    state: {show: 'sample'},
    pushState(state) { this.state = state; },
    back() { window.dispatchEvent(new Event('popstate')); },
  };
  runInNewContext(readFileSync(new URL('../archive-loader.js', import.meta.url), 'utf8'),
    {window, location, history});
  const events = [];
  window.addEventListener('popstate', () => events.push('route'));
  const close = window.LORE_ARCHIVE_SOURCE.pushEditor(() => events.push('close'));
  return {history, location, events, close};
}

test('Back from full editor preserves the reader and consumes a single entry', () => {
  const {history, events} = reader();
  assert.equal(history.state.show, 'sample');
  history.back();
  assert.deepEqual(events, ['close']);
  history.back();
  assert.deepEqual(events, ['close', 'route']);
});

test('Return only removes the editor entry once', () => {
  const {history, events, close} = reader();
  close();
  close();
  assert.deepEqual(events, []);
  history.back();
  assert.deepEqual(events, ['route']);
});

test('a different URL reaches the regular router', () => {
  const {history, location, events} = reader();
  location.href = 'https://reader.example/';
  history.back();
  assert.deepEqual(events, ['close', 'route']);
});
