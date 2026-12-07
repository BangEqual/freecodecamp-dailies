const formatDate = require("../src/formateDate");

test ("Formats dats in YYYY-MM-DD format", () => {
    expect (formatDate("December 6, 2025")) .toStrictEqual("2025-12-06");
    expect (formatDate("January 1, 2000")) .toStrictEqual("2000-01-01");
    expect (formatDate("November 11, 1111")) .toStrictEqual("1111-11-11");
    expect (formatDate("September 7, 512")) .toStrictEqual("512-09-07");
    expect (formatDate("May 4, 1950")) .toStrictEqual("1950-05-04");
    expect (formatDate("February 29, 1992")) .toStrictEqual("1992-02-29");
})