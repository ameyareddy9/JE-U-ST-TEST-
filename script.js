export function capitalize(str) {
  if (!str) return "";
  return str[0].toUpperCase() + str.slice(1);
}

export function reverseString(str) {
  return str.split("").reverse().join("");
}

export const calculator = {
  add(a, b) {
    return a + b;
  },
  subtract(a, b) {
    return a - b;
  },
  divide(a, b) {
    if (b === 0) throw new Error("Cannot divide by zero");
    return a / b;
  },
  multiply(a, b) {
    return a * b;
  },
};

function isLetter(char) {
  return (char >= "a" && char <= "z") || (char >= "A" && char <= "Z");
}

function shiftChar(char, shift) {
  const code = char.charCodeAt(0);
  const base = char >= "a" ? 97 : 65; // 'a' = 97, 'A' = 65

  // Double modulo handles both positive and negative shifts cleanly
  const shiftedCode = ((((code - base + shift) % 26) + 26) % 26) + base;
  return String.fromCharCode(shiftedCode);
}

export function caesarCipher(str, shift) {
  return str
    .split("")
    .map((char) => (isLetter(char) ? shiftChar(char, shift) : char))
    .join("");
}

export function analyzeArray(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new Error("Input must be a non-empty array of numbers");
  }

  const length = arr.length;
  const sum = arr.reduce((total, num) => total + num, 0);
  const min = Math.min(...arr);
  const max = Math.max(...arr);

  return {
    average: sum / length,
    min,
    max,
    length,
  };
}

