function toSnake(camel) {
    camel = camel.split('');
    for(let i = 0; i < camel.length; i++) {
        if(/[A-Z]/.test(camel[i])) {
            camel[i] = camel[i].toLowerCase();
            camel.splice(i, 0, '_');
            
        }
    }
    return camel.join('');
}

module.exports = toSnake;