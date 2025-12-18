export function duplicatesInArray(arr) {
    let res = []
    let seen = {}
    for(let i=0; i<arr.length; i++) {
        seen[arr[i]] = (seen[arr[i]] || 0) + 1
    }
    
    for(const key in seen) {
        const val = seen[key]
        if(val > 1) {
            res.push(Number(key))
        }
    }
    
    return res;
}

console.log(duplicatesInArray([1, 2, 3, 2, 4, 5, 1]))

// return the first duplicate element

// function duplicatesInArray(arr) {
//     let seen = {}
//     for(let i=0; i<arr.length; i++) {
//         seen[arr[i]] = (seen[arr[i]] || 0) + 1
//         if(seen[arr[i]] > 1) {
//             return arr[i]
//         }
//     }
// }

// console.log(duplicatesInArray([1,2, 3, 2, 4, 5, 1]))