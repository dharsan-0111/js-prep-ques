function isAnagram(str1, str2) {
    if(str1.length !== str2.length) return false
    
    let frequencyMap1 = {}, frequencyMap2 = {}
    str1?.split('')?.map((item) => {
        frequencyMap1[item] = (frequencyMap1[item] || 0) + 1
    })
    str2?.split('')?.map((item) => {
        frequencyMap2[item] = (frequencyMap2[item] || 0) + 1
    })
    
    for(let key in frequencyMap1) {
        if(frequencyMap1[key] !== frequencyMap2[key]) {
            return false
        }
    }
    return true
}

console.log(isAnagram('helloe', 'oleolh'))