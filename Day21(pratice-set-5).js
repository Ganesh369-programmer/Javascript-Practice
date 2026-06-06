const prompt = require('prompt-sync') ({sigint : true})
//Q1. create array , take element from user and store it in array.

let a = [1 , 2, 4]
// let p = prompt("Enter num ")
// let i = Number.parseInt(p)
// a.push(i)
console.log(a)



//keep adding array until 0 
// let arr = [2 , 3 , 4 , 5]
// let i 
// do{
//      i = prompt("Enter num ")
//      i = Number.parseInt(i)
//     arr.push(i)
//     console.log(arr)
// }while(i != 0)


// Q3 :- filter for number
arr = [1 , 10 , 20 , 30 , 40 , 33 , 55 ]
let div = arr.filter((i) => {
    return i%10 == 0
})
console.log(div)

//Q4 :- make a sqare of array
let sqare = arr.map((i) => {
    return i * i
})
console.log(sqare)