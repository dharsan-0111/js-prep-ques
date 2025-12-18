function maxSubArray(arr, k) {
    let maxSum = 0, windowSum = 0
    
    for(let i=0; i<k; i++) {
        windowSum += arr[i]
    }
    maxSum = windowSum
    
    for(let i=k; i<arr.length; i++) {
        let dropped = arr[i-k]
        let added = arr[i]
        
        windowSum = windowSum - dropped+added
        
        if(windowSum > maxSum) {
            maxSum = windowSum
        }
    }
    
    return maxSum
}

console.log(maxSubArray([2, 1, 5, 1, 3, 2], 3)) // -> 9