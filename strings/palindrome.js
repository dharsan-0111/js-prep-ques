function isPalindrome(str1, str2) {
    if(str1.length !== str2.length) return false
    
    const str2Splitted = str2?.split('')?.reverse()?.join('')
    if(str1 === str2Splitted) return true
    
    return false
}

console.log(isPalindrome('hello', 'ollehs'))