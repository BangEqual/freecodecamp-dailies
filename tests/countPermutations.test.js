const countPermutations = require('../src/countPermutations')

test ("it permutes through possible strings", () =>{
    expect(countPermutations("abb")).toStrictEqual(3);
    expect(countPermutations("abc")).toStrictEqual(6);
    expect(countPermutations("racecar")).toStrictEqual(630);
    expect(countPermutations("freecodecamp")).toStrictEqual(39916800);
});