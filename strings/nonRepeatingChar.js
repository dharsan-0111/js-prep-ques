function nonRepeatingChar(word) {
    let seen = {}
    for(let i=0; i<word.length; i++) {
        seen[word[i]] = (seen[word[i]] || 0) + 1
    }
    
    for(let i=0; i<word.length; i++) {
        if(seen[word[i]] === 1) return word[i]
    }
}

console.log(nonRepeatingChar('aabbcd'))