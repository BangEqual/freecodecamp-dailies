function compressString(sentence) {
    let words = [];
    let sentenceArray = sentence.split(' ');
    for (let i = 0; i < sentenceArray.length; i++) {
        let word = sentenceArray[i];
        if (!words.length) {
            words.push({
                'word': word,
                'count': 1
            });
        } else {
            let lastWord = words[words.length-1];
            if (lastWord.word === word) {
                words[words.length-1].count++;
            } else {
                words.push({
                    'word': word,
                    'count': 1
                });
            }
        }
    }
    let list = [];
    for (let i = 0; i < words.length; i++) {
        let word = words[i];
        if (word.count > 1) {
            list.push(`${word.word}(${word.count})`);
        } else {
            list.push(word.word);
        }
    }

    return list.join(' ');
}

module.exports = compressString;