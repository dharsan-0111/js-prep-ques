function flattenByDepth(arr, depth = 0) {
    const newArr = [];
    for(let i=0; i<arr.length; i++) {
        const val = arr[i]
        
        if(Array.isArray(val) && depth > 0) {
            newArr.push(...flattenByDepth(val, depth-1))
        } else {
            newArr.push(val)
        }
    }
    
    return newArr;
}

console.log(flattenByDepth([1, [2, [3, [4]]]], 2))