// loop on array
f1 = ["apple" , "banana" , "mango"]
for(let i = 0 ; i < f1.length ; i ++){
    console.log(f1[i])
}


//foreach
console.log("\n For Each loop")
f1.forEach((i) => {
    console.log(i)
})


//from :- use for convert a string to array 
console.log(" From() string")
let a = "Ganesh"
let b = Array.from(a)
console.log(b)


//for...of  :- iterate over array 
cars = ['bugati' , 'marcedies' , 'rolls royce' , 'ferrari' , 'lembogini']
console.log("\n for.. of loop ")
for (let i of cars){
    console.log(i)
}


console.log('\nfor...in  loop')
for (let i in cars){
    console.log(cars[i])
}