function moveZerosToEnd(arr) {
    let saneArr = [];

    for(let i=0; i<arr.length; i++) {
        if(arr[i] !== 0) saneArr.push(arr[i])
    }
    
    let zeroCount = arr.length - saneArr.length 
    for(let i=0; i<zeroCount; i++) {
        saneArr.push(0)
    }
    
    return saneArr
}

console.log(moveZerosToEnd([1,3,4,0,0,5]))