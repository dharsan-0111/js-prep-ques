function findMissingElemInArr(arr) {
    let n = arr.length + 1
    let expectedSum = n * (n+1) / 2
    let currentSum = arr.reduce((acc, curr) => acc+curr, 0)

    return expectedSum - currentSum
}

console.log(findMissingElemInArr([1,3,4,5]))