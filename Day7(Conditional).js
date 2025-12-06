const prompt = require('prompt-sync')({ sigint: true });


let i = prompt("Enter Age");

if(i < 0){
    console.log("Invalid age")
}
else if(i > 0 && i >= 18){
    console.log("you are Eligible to Vote ")

}
else if(i < 18){
    console.log("You are less than 18 not eligible ")
}


let s = parseInt(prompt("Enter the Number "))

switch(s){
    case 1:
        console.log('This is Number 1')
        break
    
    case 2:
        console.log('This is number 2')
        break

    case 3:
        console.log('This is Number 3')
        break

    default:
        console.log(`Chukicha Number Taklas ${s}`)
}


let b = prompt("Enter Your Mood ")
let t 
console.log("Your Mood ",(b === "good" ? "is Good " : "is Bad "))