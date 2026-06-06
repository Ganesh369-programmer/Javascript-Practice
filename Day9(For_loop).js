const prompt = require('prompt-sync')({ sigint:true })

// let n = prompt("Enter Number ")
// n = Number.parseInt(n)

// for(let i = 0 ; i < n ; i++){
//     console.log(i)
// }


obj = {
    ganesh : 99 , 
    ram : 60 ,
    shyam : 70
}

for (let a in obj){ // it is specially use for iterate over the object
    console.log("Names :"+a+"Marks :"+obj[a])

}

j = "i am the John Wick"
for(let b in j){
    console.log(j[b])  // it is use for iterate over the String 
}

