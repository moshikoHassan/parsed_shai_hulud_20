// Random string generator - deobfuscated from tL0
/**
 * Generate a random string of 18 characters
 * @returns {string} Random string
 */
export function generateRandomString() {
  return Array.from(
    { length: 18 },
    () => Math.random().toString(36).slice(2, 3)
  ).join('');
}

