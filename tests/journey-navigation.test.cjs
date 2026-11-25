const test = require('node:test');
const assert = require('node:assert/strict');
const { findNextSection } = require('../navigation.js');

const sectionAt = (top) => ({ getBoundingClientRect: () => ({ top }) });

test('returns the first section below the default viewport threshold', () => {
  const first = sectionAt(80);
  const next = sectionAt(140);
  const later = sectionAt(320);

  assert.equal(findNextSection([first, next, later]), next);
});

test('supports array-like collections such as NodeList', () => {
  const first = sectionAt(116);
  const second = sectionAt(240);
  const nodeListLike = { 0: first, 1: second, length: 2 };

  assert.equal(findNextSection(nodeListLike), first);
});

test('uses a custom threshold when provided', () => {
  const before = sectionAt(150);
  const after = sectionAt(190);

  assert.equal(findNextSection([before, after], 175), after);
});

test('returns null when no section is below the threshold', () => {
  assert.equal(findNextSection([sectionAt(10), sectionAt(115)]), null);
});
