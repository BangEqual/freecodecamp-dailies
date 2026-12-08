function convertToKgs(lbs) {
    let lbUnit = (lbs === 1) ? 'pound' : 'pounds';
    let kgs = Math.round(lbs * 45.3592);
    let kgUnit = (kgs === 100) ? 'kilogram' : 'kilograms';
    return `${lbs} ${lbUnit} equals ${(kgs/100).toFixed(2)} ${kgUnit}.`
}

module.exports = convertToKgs;