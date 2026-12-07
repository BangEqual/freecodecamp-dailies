function toDecimal(binary) {
    
    let decimal = 0;
    binary = binary.split('').reverse();
    for (let i = 0; i < binary.length; i++) {
        let val = binary[i];
        if (val === '1') {
            decimal += Math.pow(2, i);
        }
    }
    
    return decimal;
    
    // this is the more "cheaty" way :D
    // return parseInt(binary, 2);
}

module.exports = toDecimal;