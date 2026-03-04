
// TODO: Escribe pruebas unitarias para isPalindrome.
// Sugerencias: "radar" -> true; "anita lava la tina" -> true; "python" -> false; "" -> true; "Radar" -> true
const { isPalindrome } = require('../src/stringUtils.js');

test('radar', () => {
  expect(isPalindrome('radar')).toBe(true);
});

test('Radar', () => {
  expect(isPalindrome('Radar')).toBe(true);
});

test('anita lava la tina', () => {
  expect(isPalindrome('anita lava la tina')).toBe(true);
});

test('python', () => {
  expect(isPalindrome('python')).toBe(false);
});

test('cadena vacía', () => {
  expect(isPalindrome('')).toBe(true);
});