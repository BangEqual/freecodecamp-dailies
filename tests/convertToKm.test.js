const convertToKm = require('../src/convertToKm');

test("converts miles to km", () => {
    expect(convertToKm(1)).toStrictEqual(1.61);
    expect(convertToKm(21)).toStrictEqual(33.8);
    expect(convertToKm(3.5)).toStrictEqual(5.63);
    expect(convertToKm(0)).toStrictEqual(0);
    expect(convertToKm(0.621371)).toStrictEqual(1);
})