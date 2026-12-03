const countWords = require("../src/countWords");

test("Can count words correctly", () => {
    expect(countWords("Hello world")).toStrictEqual(2);
    expect(countWords("The quick brown fox jumps over the lazy dog.")).toStrictEqual(9);
    expect(countWords("I like coding challenges!")).toStrictEqual(4);
    expect(countWords("Complete the challenge in JavaScript and Python.")).toStrictEqual(7);
    expect(countWords("The missing semi-colon crashed the entire internet.")).toStrictEqual(7);
});