const toDecimal = require("../src/binToDec");

test('BinToDec returns correct value', () => {
    expect(toDecimal("101")).toStrictEqual(5);
    expect(toDecimal("1010")).toStrictEqual(10);
    expect(toDecimal("10010")).toStrictEqual(18);
    expect(toDecimal("1010101")).toStrictEqual(85);
});