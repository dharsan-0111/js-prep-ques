// Reverse

function printNumbersInReverse(n) {
    if(n === 0) return
    console.log(n)
    printNumbersInReverse(n-1)
}

printNumbersInReverse(5)

// Forward

function printNumbersInForward(n) {
    if(n === 0) return
    printNumbersInForward(n-1)
    console.log(n)
}

printNumbersInForward(5)