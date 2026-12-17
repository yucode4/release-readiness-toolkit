const test = require('node:test');
const assert = require('node:assert/strict');

const {
    isValidDate
} = require('../src/date-validator');

test('accept valid date', () => {
    assert.equal(isValidDate('2026-12-17'), true);
});

test('reject invalid date', () => {
    assert.equal(isValidDate('2026-02-30'), false);
});

test('reject invalid date format', () => {
    assert.equal(isValidDate('not-a-date'), false);
});