const infected = require('../src/infected');

test("Count of infect comps over time", () => {
    expect(infected(0)).toStrictEqual(1);
    expect(infected(1)).toStrictEqual(2);
    expect(infected(3)).toStrictEqual(6);
    expect(infected(8)).toStrictEqual(152);
    expect(infected(17)).toStrictEqual(39808);
    expect(infected(25)).toStrictEqual(5217638);
});