const imageSearch = require('../src/imageSearch');

test("image search functions as expected", () => {
    expect(imageSearch(["dog.png", "cat.jpg", "parrot.jpeg"], "dog")).toStrictEqual(["dog.png"]);
    expect(imageSearch(["Moon.png", "sun.jpeg", "stars.png"], "PNG")).toStrictEqual(["Moon.png", "stars.png"]);
    expect(imageSearch(["cat.jpg", "dogToy.jpeg", "kitty-cat.png", "catNip.jpeg", "franken_cat.gif"], "Cat")).toStrictEqual(["cat.jpg", "kitty-cat.png", "catNip.jpeg", "franken_cat.gif"]);
});