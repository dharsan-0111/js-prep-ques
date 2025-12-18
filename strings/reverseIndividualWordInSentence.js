function reverseIndividualWord(sentence) {
    let splittedSentence = sentence?.split(' ')
    let reversed = splittedSentence?.map((item) => {
        return item?.split('')?.reverse()?.join('')
    })
    
    return reversed?.join(' ');
}

console.log(reverseIndividualWord('Hello world'))