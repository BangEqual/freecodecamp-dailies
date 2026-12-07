function difference(arr1, arr2) {
    let differences = [];
    
    for (let i = 0; i < arr1.length; i++) {
        if (!arr2.includes(arr1[i])) {
            differences.push(arr1[i]);
        }
    }
    for (let i = 0; i < arr2.length; i++) {
        if (!arr1.includes(arr2[i])) {
            differences.push(arr2[i]);
        }
    }

    return differences;
}

module.exports = difference;