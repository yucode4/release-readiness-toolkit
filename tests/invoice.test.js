const test = require('node:test');
const assert = require('node:assert/strict');

const {
    calculateTax,
    calculateTotal
} = require('../src/invoice');

test('calculate tax correctly', () => {
    const result = calculateTax(1999, 0.0825);

    assert.equal(result, 165);
});

test('calculate invoice total correctly', () => {
    const result = calculateTotal(1999, 0.0825);

    assert.equal(result, 2164);
});

test('zero tax should return zero', () => {
    assert.equal(calculateTax(10000, 0), 0);
});