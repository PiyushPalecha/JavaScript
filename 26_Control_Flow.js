//lec 26- Control Flow in JS ------------------------------------------------------

//-> means hamesa pura code run nhi hona chaiya ex abhi login ho to uska code, logout ho tu uske like this

//if---

// const isUserLoggedIn = true
// const temperature = 41
// if(temperature < 50){
//     console.log("less than 50")
// }
// console.log("temperature is greater than 50")

//<,>,<=, >=, ==, != ,===, !==

//error is good
/*
const score = 200
if(score > 100){
    let power = "fly" // var power = "fly"-> if we use this it not give error
    console.log(`user power: ${power}`);
}
console.log(`user power: ${power}`); // using let in line 18 it give error its true because out of scope we can`t excesses variable
*/

/*
const balance = 1000
if(balance > 500) console.log("test")
    console.log("test2")
*/

const month = 3 //o/p-> march
switch(month){
    case 1:
        console.log("january")
        break;
    case 2:
        console.log("feb")
        break;
    case 3:
        console.log("march")
        break;
    case 4:
        console.log("april")
        break;
    default:
        console.log("invalid month")
        break;
}

//IMP FOR INTERIVEW---------------------------------------------------------
//falsy values
//false,0,-0,BigInt ,0n, "", null, undefined, NaN
//truthy values
//true,"0",'false', " ", function(){}, 1,-1,1n, " ", [], {}

const emptyObj = {}
if(Object.keys(emptyObj).length === 0){
    console.log("empty object"); 
} //o/p->empty object

/*
false == 0 o/p->true

false == '' o/p-> true

0 == '' o/p-> true
*/

//operator
//-> Nullish Coalescing Operator (??): null undefined
let val1;
// val1 = 5 ?? 10   //  o/p-> 5

val1 = null ?? 10 //  o/p-> 10
console.log(val1);

//terniary operator
//condition ? true : false

const iceTeaPrice = 100
iceTeaPrice >= 80 ? console.log("less than 80") : console.log("more than 80")
