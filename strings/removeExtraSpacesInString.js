function cleanUpString(str) {
    return str.trim()?.split(' ')?.filter(item => item !== '')?.join(' ')
}

console.log(cleanUpString(' I love   frontend '))