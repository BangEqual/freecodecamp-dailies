const toSnake = require('../src/toSnake');

test ("camelCase to snake_case", () => {
    expect(toSnake("helloWorld")).toStrictEqual("hello_world");
    expect(toSnake("myVariableName")).toStrictEqual("my_variable_name");
    expect(toSnake("freecodecampDailyChallenges")).toStrictEqual("freecodecamp_daily_challenges");
});