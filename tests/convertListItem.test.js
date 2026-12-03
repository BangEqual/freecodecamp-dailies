const convertListItem = require('../src/convertListItem');

test ("Converts to a list item from a string", () => {
    expect(convertListItem("1. My item")).toStrictEqual("<li>My item</li>");
    expect(convertListItem(" 1.  Another item")).toStrictEqual("<li>Another item</li>");
    expect(convertListItem("1 . invalid item")).toStrictEqual("Invalid format");
    expect(convertListItem("2. list item text")).toStrictEqual("<li>list item text</li>");
    expect(convertListItem(". invalid again")).toStrictEqual("Invalid format");
    expect(convertListItem("A. last invalid")).toStrictEqual("Invalid format");
});