const mostFrequent = require('../src/mostFrequent');

test("most frequent should return the most frequently found item", () =>{
    expect(mostFrequent(["a", "b", "a", "c"])).toStrictEqual("a");
    expect(mostFrequent([2, 3, 5, 2, 6, 3, 2, 7, 2, 9])).toStrictEqual(2);
    expect(mostFrequent([true, false, "false", "true", false])).toStrictEqual(false);
    expect(mostFrequent([40, 20, 70, 30, 10, 40, 10, 50, 40, 60])).toStrictEqual(40); 
});