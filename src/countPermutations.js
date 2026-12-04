function countPermutations(str) {
    const counts = {};

    const factorial = (n) => {
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result = result * i;
        }
        return result;
    }
    
    for (const ch of str) {
        counts[ch] = (counts[ch] || 0) + 1;
    }

    let denominator = 1;

    for (const count of Object.values(counts)) {
        denominator = denominator * factorial(count);
    }

    return factorial(str.length) / denominator;

}



module.exports = countPermutations;