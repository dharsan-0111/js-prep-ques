function countKeys(obj) {
    let keysCount = 0
    
    for(const key in obj) {
        keysCount += 1
        if(typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
            keysCount += countKeys(obj[key])
        }
    }
    
    return keysCount
}

const input = {
  a: 1,
  b: { c: 2, d: { e: 3, f: 4 } }
}

console.log(countKeys(input))