function mostFrequent(arr) {
    let accumulations = [];
    let largest = null;
    for (let i = 0; i < arr.length; i++) {
        let item = arr[i];
        let found = false;
        for (let j = 0; j < accumulations.length; j++) {
            if (accumulations[j].item === item) {
                accumulations[j].count++;
                found = true;
                if (!largest || accumulations[j].count > largest.count) {
                    largest = accumulations[j];
                }
                break;
            }
        }
        if (!found) {
            accumulations.push({
                item: item,
                count: 1,
            });
        }
    }
    return largest.item;
}

module.exports = mostFrequent;