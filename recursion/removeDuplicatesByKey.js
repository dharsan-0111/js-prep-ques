function removeDuplicatesByKey(arr, validKey = '') {
    const seen = new Set();
    let result = []
    
    for(const item of arr) {
        if(!seen.has(item[validKey])) {
            seen.add(item[validKey])
            result.push(item)
        }
    }
    
    return result;
}

const arr = [
  { id: 1, name: 'A' },
  { id: 2, name: 'B' },
  { id: 1, name: 'C' }
]

console.log(removeDuplicatesByKey(arr, 'id'))