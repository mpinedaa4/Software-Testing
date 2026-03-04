
import { describe, it, expect } from 'vitest'
import { isPalindrome } from '../src/stringUtils'

// TODO: completa los casos: "radar"->true, "anita lava la tina"->true, "python"->false, ""->true, "Radar"->true
describe('test isPalindrome es true', () => {
  it('radar es palíndromo', () => {
    expect(isPalindrome('radar')).toBe(true)
  });

  it('Radar es palíndromo', () => {
    expect(isPalindrome('Radar')).toBe(true)
  });

  it('anita lava la tina es palíndromo', () => {
    expect(isPalindrome('anita lava la tina')).toBe(true)
  });

  it('cadena vacía', () => {
    expect(isPalindrome('')).toBe(true)
  });
});

describe('test isPalindrome es false', () => {
  it('python es palíndromo', () => {
    expect(isPalindrome('python')).toBe(false)
  });
});