const compressString = require('../src/compressString');

test ("compresses words in sentence", () => {
    expect(compressString("yes yes yes please")).toStrictEqual("yes(3) please");
    expect(compressString("I have have have apples")).toStrictEqual("I have(3) apples");
    expect(compressString("one one three and to the the the the")).toStrictEqual("one(2) three and to the(4)");
    expect(compressString("route route route route route route tee tee tee tee tee tee")).toStrictEqual("route(6) tee(6)");
});