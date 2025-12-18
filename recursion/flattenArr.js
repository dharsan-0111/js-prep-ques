function flattenNestedArr(arr) {
    let res = []
    
    arr.forEach((item) => {
        if(Array.isArray(item)) {
            res.push(...flattenNestedArr(item))
        } else {
            res.push(item)
        }
    })
    
    return res;
}

console.log(flattenNestedArr([1, [2, [3, 4]], 5]))