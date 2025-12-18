const removeValueFromArray = (arr, value) => {
    let k = 0
    for(let i=0; i<arr.length; i++) {
        if(arr[i] !== value) {
            arr[k] = arr[i]
            k++
        }
    }
    console.log(arr)
    return k
}

console.log(removeValueFromArray([3,2,2,3], 3))