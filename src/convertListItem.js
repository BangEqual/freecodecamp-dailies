function convertListItem(markdown) {
    markdown = markdown.trim();
    regexp = /[0-9]{1,}\./;
    if (regexp.test(markdown)) {
        return '<li>' + markdown.replace(regexp, '').trim() + '</li>';
    }
    return 'Invalid format';
}

module.exports = convertListItem;