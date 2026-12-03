const verify = require('../src/signature');

test('signature verifies correctly', () => {
    expect(verify("foo", "bar", 57)).toStrictEqual(true);
    expect(verify("foo", "bar", 54)).toStrictEqual(false);
    expect(verify("freeCodeCamp", "Rocks", 238)).toStrictEqual(true);
    expect(verify("Is this valid?", "No", 210)).toStrictEqual(false);
    expect(verify("Is this valid?", "Yes", 233)).toStrictEqual(true);
    expect(verify("Check out the freeCodeCamp podcast,", "in the mobile app", 514)).toStrictEqual(true);
});