function deepClone(obj) {
  let newObj = {}
  for(const key in obj) {
      if(typeof obj[key] === 'object' && obj[key] !== null) {
          if(Array.isArray(obj[key])) {
              obj[key]?.map(item => deepClone(item))
          } else {
              newObj[key] = deepClone(obj[key])
          }
      } else {
          newObj[key] = obj[key]
      }
  }
  return newObj
}

const original = {
name: "Dharsan",
address: {
  city: "Chennai",
  pin: 600001
}
};
const newObj = deepClone(original)
newObj.name = 'Dharsan22'
const structuredCloneOfNewobj = structuredClone(original)
console.log(original)
console.log(structuredCloneOfNewobj, 'structuredCloneOfNewobj')