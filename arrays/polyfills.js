const users = [
    { name: "Alice", age: 23 },
    { name: "Bob", age: 30 },
    { name: "Charlie", age: 12 }
];

function mapMethod(arr) {
    if (arr?.length === 0) return undefined
    let names = []
    for (let i = 0; i < arr.length; i++) {
        names.push(arr[i]?.name)
    }

    return names
}

Array.prototype.myMap = function (callback) {
    let result = []
    for (let i = 0; i < this.length; i++) {
        result.push(callback(this[i], i, this))
    }
    return result
}

function filterMethod(arr, age = 0) {
    if (arr?.length === 0) return undefined

    let usersAboveAge25 = []
    for (const user of arr) {
        if (user?.age > age) {
            usersAboveAge25.push(user)
        }
    }

    return usersAboveAge25
}

Array.prototype.myFilter = function (callback) {
    let res = []
    for (let i = 0; i < this.length; i++) {
        if (callback(this[i], i, this)) {
            res.push(this[i])
        }
    }

    return res
}

function reduceMethod(arr) {
    let curr = 0, acc = 0

    for (let i = 0; i < arr.length; i++) {
        curr = arr[i]?.age
        acc += curr
    }

    return acc
}

Array.prototype.myReduce = function(callback, initialValue) {
    let acc = initialValue
    let start = 0
    
    if(acc === undefined) {
        acc = this[0]
        start = 1
    }
    
    for(let i=start; i<this.length; i++) {
        acc = callback(acc, this[i], i, this)
    }
    
    return acc
}

function findMethod(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]?.age > 28) {
            return arr[i]
        }
    }

    return undefined
}

function someMethod(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]?.age < 18) return true
    }

    return false
}

Array.prototype.some = function (callback) {
    for (let i = 0; i < this.length; i++) {
        if (callback(this[i], i, this)) return true
    }
    return false
}

function everyMethod(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]?.age < 20) return false
    }
    return true
}

Array.prototype.myFind = function (callback) {
    for (let i = 0; i < this.length; i++) {
        if (!(callback(this[i], i, this))) return false
    }
    return true
}
