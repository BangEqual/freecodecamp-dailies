const getWeekday = require('../src/getWeekday');

test("Gets the day of the week for date", () => {
    expect(getWeekday("2025-11-06")).toStrictEqual('Thursday');
    expect(getWeekday("1999-12-31")).toStrictEqual('Friday');
    expect(getWeekday("1111-11-11")).toStrictEqual('Saturday');
    expect(getWeekday("2112-12-21")).toStrictEqual('Wednesday');
    expect(getWeekday("2345-10-01")).toStrictEqual('Monday');
});