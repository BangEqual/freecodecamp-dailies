const buildMatrix = require('../src/buildMatrix');

test("It correctly builds rows a cols of matrix",  () => {
    expect(buildMatrix(2, 3)).toStrictEqual([[0, 0, 0],[0, 0, 0]]);
    expect(buildMatrix(3, 2)).toStrictEqual([[0, 0], [0, 0], [0, 0]]);
    expect(buildMatrix(4, 3)).toStrictEqual([[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]]);
    expect(buildMatrix(9, 1)).toStrictEqual([[0], [0], [0], [0], [0], [0], [0], [0], [0]]);

});