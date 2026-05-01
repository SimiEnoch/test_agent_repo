const { add } = require('./math');

test('adds 1 + 2 to equal 3', () => {
  expect(add(1, 2)).toBe(3);
});

test('returns 0 if a parameter is missing', () => {
  expect(add(1)).toBe(0);
});