const { countVowels } = require('./countVowels');

test('counts vowels in a lowercase word', () => {
  expect(countVowels('hello')).toBe(2);
});

test('counts vowels in a word with uppercase letters', () => {
  expect(countVowels('WORLD')).toBe(1);
});

test('returns 0 for empty string', () => {
  expect(countVowels('')).toBe(0);
});

test('counts all vowels in AEIOU', () => {
  expect(countVowels('AEIOU')).toBe(5);
});
