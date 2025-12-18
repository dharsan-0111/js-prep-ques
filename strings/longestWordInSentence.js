function longestWordInSentence(sentence) {
    let wordsSplitted = sentence?.split(' ')
    let longest = ''
    
    for(let i=0; i<wordsSplitted.length; i++) {
        if(wordsSplitted[i]?.length > longest.length) {
            longest = wordsSplitted[i]
        }
    }
    console.log(longest)
}

longestWordInSentence('I have 2 years of Frontend experience')