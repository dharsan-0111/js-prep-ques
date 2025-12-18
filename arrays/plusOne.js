function plusOne(digits) {
    let newDigit = BigInt(digits?.join(''))
    newDigit = newDigit+1n
    return newDigit?.toString()?.split('')?.map(Number)
};

console.log(plusOne([4,3,2,1]))