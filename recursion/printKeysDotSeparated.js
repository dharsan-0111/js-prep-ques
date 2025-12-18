const objRecursion = (obj, parentKey = '', result = {}) => {
    for(const key in obj) {
        const newKey = parentKey ? `${parentKey}.${key}` : key;
        const value = obj[key];
        if(typeof value === 'object' && value !== null && !Array.isArray(value)) {
            objRecursion(value, newKey, result)
        } else {
            result[newKey] = value
        }
    }
    
    return result
}

const input = {
  a: 1,
  b: {
    c: 2,
    d: {
      e: 3
    }
  }
}

console.log(objRecursion(input))

// Extract all keys as array - Object.keys ployfill

function extractKeysFromObj(obj) {
  let res = []
  for(const key in obj) {
      res.push(key)
      const val = obj[key]
      if(typeof val === 'object' && val !== null && !Array.isArray(val)) {
          res.push(...extractKeysFromObj(val))
      }
  }
  return res
}