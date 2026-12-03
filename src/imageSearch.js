function imageSearch(images, term) {
    return images.filter(image => {
            return image.toLowerCase().indexOf(term.toLowerCase()) != -1;
    });
}

module.exports = imageSearch;