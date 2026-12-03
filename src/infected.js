function infected(days) {
    let computers = 1;
    for (let day = 1; day <= days; day++) {
        computers = computers * 2;
        if (day % 3 === 0) {
            let patched = Math.ceil(computers * .2);
            computers -= patched;
        }
    }
    return computers;
}

function infected2(days) {
    computers = 1;
    for (let day = 1; day <= days; day++) {
        computers *= 2;
        if (day % 3 === 0) {
            const patched = Math.ceil(computers * 0.2);
            computers -= patched;
        }
  }
  return computers;
}

module.exports = infected;