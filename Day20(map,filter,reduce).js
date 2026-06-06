// map :- generate new array by existing array 
let a = [1 , 2 , 3 , 4 , 5]
let sqaur = a.map((i) => {
    return i * i
})
console.log(sqaur)

//conver integer into string 
let str = a.map((i) =>{
    return i.toString()
})
console.log(str)


//if we use map , instead of filter  
let f1 = a.map((i) =>{
    return i > 3
})
console.log(f1) //[ false, false, false, true, true ]


//filter function 
let f = a.filter((i) =>{
    return i > 3
})
console.log(f)


//reduce :- specially use for reduce the array 

let sum = a.reduce((i , j) =>{
    return i + j
})
console.log(sum)