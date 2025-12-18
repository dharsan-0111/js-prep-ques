function debounceFn(func, delay) {
    let timeoutId
    return function(...args) {
        const context = this
        clearTimeout(timeoutId)
        timeoutId = setTimeout(() => {
            func.apply(context, args)
        }, delay)
    }
}

function simple() {
    console.log('Print this after 1 second')
}

const debouncedFn = debounce(simple, 1000)

debouncedFn()
debouncedFn()


