function fibonaucci(N) {
    if(N === 0) return 0
    if(N === 1) return 1
    
    let fib = 1;
    for(let i=0; i<N; i++) {
        fib = fibonaucci(N-1) + fibonaucci(N-2)
    }
    
    return fib
}

console.log(fibonaucci(6))