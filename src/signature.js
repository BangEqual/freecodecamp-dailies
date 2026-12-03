function verify(message, key, signature) {
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let computedSignature = 0;
    for (let i = 0; i < message.length; i++) {
        let char = lower.indexOf(message[i]);
        if (char === -1) {
            char = 26 + upper.indexOf(message[i]);
            if (char === 25) {
                continue;
            }
        }
        computedSignature += char+1;
    }

    for (let i = 0; i < key.length; i++) {
        let char = lower.indexOf(key[i]);
        if (char === -1) {
            char = 26 + upper.indexOf(key[i]);
            if (char === 25) {
                continue;
            }
        }
        computedSignature += char+1;
        
    }

    return computedSignature === signature;
}

module.exports = verify;