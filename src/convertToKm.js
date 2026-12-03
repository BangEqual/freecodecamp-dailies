function convertToKm(miles){
    let km =  miles * 160.9344;
    return Math.round(km)/100;
}

module.exports = convertToKm;