import { capitalize, reverseString, calculator, caesarCipher, analyzeArray} from "./script.js";

describe("capitalize", () => {
  test("capitalizes the first character of a lowercase string", () => {
    expect(capitalize("hello")).toBe("Hello");
  });

  test("keeps an already capitalized string capitalized", () => {
    expect(capitalize("World")).toBe("World");
  });

  test("handles a single character", () => {
    expect(capitalize("a")).toBe("A");
  });

  test("returns an empty string when given an empty string", () => {
    expect(capitalize("")).toBe("");
  });
});

describe("reverseString", () => {
  test("reverses a regular word", () => {
    expect(reverseString("hello")).toBe("olleh");
  });

  test("reverses a string with spaces and punctuation", () => {
    expect(reverseString("hello, world!")).toBe("!dlrow ,olleh");
  });

  test("handles an empty string", () => {
    expect(reverseString("")).toBe("");
  });
});

describe("calculator", () => {
  test("adds two numbers", () => {
    expect(calculator.add(2, 3)).toBe(5);
    expect(calculator.add(-2, 5)).toBe(3);
  });

  test("subtracts two numbers", () => {
    expect(calculator.subtract(10, 4)).toBe(6);
    expect(calculator.subtract(4, 10)).toBe(-6);
  });

  test("multiplies two numbers", () => {
    expect(calculator.multiply(3, 4)).toBe(12);
    expect(calculator.multiply(5, 0)).toBe(0);
  });

  test("divides two numbers", () => {
    expect(calculator.divide(10, 2)).toBe(5);
    expect(calculator.divide(0.3, 0.1)).toBeCloseTo(3);
  });

  test("throws an error when dividing by zero", () => {
    expect(() => calculator.divide(5, 0)).toThrow("Cannot divide by zero");
  });
});

describe("caesarCipher", () => {
  test("shifts lowercase letters by the given factor", () => {
    expect(caesarCipher("abc", 3)).toBe("def");
  });

  test("wraps from z to a", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
  });

  test("preserves letter case", () => {
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
  });

  test("leaves punctuation, spaces, and numbers unchanged", () => {
    expect(caesarCipher("Hello, World! 123", 3)).toBe("Khoor, Zruog! 123");
  });

  test("handles shift factors larger than 26", () => {
    expect(caesarCipher("abc", 29)).toBe("def");
  });

  test("handles negative shift factors", () => {
    expect(caesarCipher("abc", -3)).toBe("xyz");
    expect(caesarCipher("Khoor, Zruog!", -3)).toBe("Hello, World!");
  });

  test("returns the original string when shift is 0", () => {
    expect(caesarCipher("Hello, World!", 0)).toBe("Hello, World!");
  });
});

describe("analyzeArray", () => {
  test("analyzes a standard array of positive numbers", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });

  test("handles an array with a single element", () => {
    expect(analyzeArray([5])).toEqual({
      average: 5,
      min: 5,
      max: 5,
      length: 1,
    });
  });

  test("handles negative numbers", () => {
    expect(analyzeArray([-10, -2, -5, -3])).toEqual({
      average: -5,
      min: -10,
      max: -2,
      length: 4,
    });
  });

  test("handles floating-point averages", () => {
    const result = analyzeArray([1, 2, 4]);
    expect(result.average).toBeCloseTo(2.3333, 4);
    expect(result.min).toBe(1);
    expect(result.max).toBe(4);
    expect(result.length).toBe(3);
  });

  test("throws an error for an empty array", () => {
    expect(() => analyzeArray([])).toThrow(
      "Input must be a non-empty array of numbers"
    );
  });
});