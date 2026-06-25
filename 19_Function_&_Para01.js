//lec 19 
function sayMyName(){
    console.log("H");
    console.log("E");
    console.log("L");
    console.log("L");
    console.log("O");

}
// sayMyName -> reference
// sayMyName() -> execution
sayMyName();

function addTwoNumbers(number1, number2){
    console.log(number1 + number2);

}
// addTwoNumbers("result: ",4,3);--->o/p result: 7
const result = addTwoNumbers(5,3);
console.log("result: ",result);
//ye result undifined they reha hai means function kuch return nhi kar reha hai 

//so we can use 
function addTwoNumbers(number1, number2){
    // let result = number1 + number2;
    // return result;
    //or this both are different thing
    return number1+number2;
}
// console.log("new fun result: ",addTwoNumbers(3,3));//o/p->6

const ans = addTwoNumbers(4,4);
console.log("answer: ",ans); //o/p -> 8



function loginUserMessage(username){
    return `${username} just logged in`
}
console.log(loginUserMessage("hitesh"));//o/p->hitesh just logged in
//if we dont pass any value in this than it show undefined  
console.log(loginUserMessage()); //o/p-> undefined

function loginUserMessage(username){
    if(username === undefined){ //or->!username
        console.log("please enter a username");
        return;
    }
    return `${username} just logged in`
}

//lec 20---------------------------------------------
//...num1 this parameter use as spread operator
function calculateCartPrice(...num1){
    return num1;
}
console.log(calculateCartPrice(200, 400,422))


//----------------------------------
const user = {
    username: "hitesh",
    price: 199
}
function handleObject(anyobject){
    console.log(`username is ${anyobject.username} and price is ${anyobject.price}`);
}
handleObject(user);   //o/p-> username is hitesh and price is 199



//lec 21 --- global and local scope-------------------------------------------
//{} curly brac. hi har language me scope operator hai


/* in variable ka scope is curly bracket end ho reha hai vha tak hi hai
   agar haum a or b varuable ko print karva rahe hai to error show ho reha hai
   variable is not defined  
   but in case of c it print o/p becaue of var data type 
*/

if(true){
    let a = 10;
    const b = 20;
    var c = 30;
}

// console.log(a);
// console.log(b);
console.log(c); //o/p-> 30 

//ex 
let a = 300; //this is in global scope
if(true){
    let a = 10; // this is in block scope
    const b = 20;
    console.log("inner: ",a); //o/p-> 10
    
}
console.log(a); //o/p-> 300

// function one(){
//     const username = "hitesh"
//     function two(){
//         const website = "youtube"
//         console.log(username);
//     }
//     console.log(website);
//     two();
    
// }

/*

//two syntax of function 
console.log("we call fun before initilization without const :",addone(5))  //o/p->6
function addone(num){
    return num+1
}

// console.log("this function declare with const keyword we call before initilization:",addTwo(5)) 
//this give error becaue  hamne function ko ek variable me hold kiya hai 
const addTwo = function(num){
    return num+2
}

*/


// lec 23---------------------------------------------------/
//Arrow function in js

//this -> keyword current context to reffer karta  hai
const person1 = {
    username1: "piyush",
    price1: 999,

    welcomeMessage: function(){
        console.log(`${this.username1}, welcome to website`);
        
        // console.log(this) //o/p->piyush, welcome to website
       /* o/p->{
          username1: 'piyush',
          price1: 999,
          welcomeMessage: [Function: welcomeMessage]
        }
        mitul, welcome to website
        {
          username1: 'mitul',
          price1: 999,
          welcomeMessage: [Function: welcomeMessage]
        }
          */
    }
}
person1.welcomeMessage()
person1.username1 = "mitul"
person1.welcomeMessage() //o/p-> mitul, welcome to website  

// console.log(this) //0/p-> {} reason agar aap node environment ke andar hai to this refer karta hai empty object ko 
 
//imp->browser ke andar jo global object hai vo hai window object

//arrow fun
/*---------------------
function chai(){
    let username = "killer"
    console.log(this.username) //o/p-> undefined 
    //agar aap function(node) ke andar this ko run karte ho to  o/p me bhut sari value sex global indentation val etc ati hai  
}
chai()

*/

//-----------
const chai = function() {
    let username = "palecha"
    console.log(this.username); //o/p-> undefined
}
chai()

const chai1 = () => {
    let username = "palecha"
    console.log(this.username); //o/p-> undefined
}
chai1()

// const addTwo = (num1, num2) => {
//     return num1 + num2
// }
// console.log(addTwo(3,4))// o/p- > 7

//implicent return 
// const addTwo = (num1, num2) =>  num1 + num2
const addTwo = (num1, num2) =>  ({username: "piyush palecha"})
console.log(addTwo(4,4)) //o/p-> 8
 