function countVowelsInString(str) {
    let count = 0
    
    str?.toLowerCase().split('')?.map((item) => {
        if(['a', 'e', 'i', 'o', 'u'].includes(item)) count += 1
    })
    
    return count
}

console.log(countVowelsInString("I build UIs with React"))