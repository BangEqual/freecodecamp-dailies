const convertToKgs = require("../src/converttToKgs");

test ("it converts lbs to kgs correctly", () => {
    expect(convertToKgs(1)).toStrictEqual("1 pound equals 0.45 kilograms.");
    expect(convertToKgs(0)).toStrictEqual("0 pounds equals 0.00 kilograms.");
    expect(convertToKgs(100)).toStrictEqual("100 pounds equals 45.36 kilograms.");
    expect(convertToKgs(2.5)).toStrictEqual("2.5 pounds equals 1.13 kilograms.");
    expect(convertToKgs(2.20462)).toStrictEqual("2.20462 pounds equals 1.00 kilogram.");
});