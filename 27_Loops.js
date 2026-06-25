//for loop
/*
for(let index =0; index < Array.length; index++){
    const element = array[index];
}
*/

//while loop
let index =0
while(index <= 10){
    console.log(`value of index is ${index}`);
    index = index + 2
}

let myArray = ['flash' , "batman", "superman"]

let arr = 0
while(arr < myArray.length){
    console.log(`Value is ${myArray[arr]}`);
    arr = arr + 1
}


let score = 11
do{
    console.log(`score is ${score}`);
    score++;
}while(score <= 10);

//lec 29--------------------
// [{}, {}, {}] // inside array multiple objects
//["", "", ""]

const arr2 = [1,2,3,4,5]
for(const num of arr2){
    // console.log(num); 
}

const greetings = "Hello world"
for(const greet of greetings){
    console.log(`Each char is ${greet}`)
}
/*
o/p->
Each char is H
Each char is e
Each char is l
Each char is l
Each char is o
Each char is
Each char is w
Each char is o
Each char is r
Each char is l
Each char is d
*/

//Maps:-> it is an object that hold key value pair
const map = new Map()
map.set('IN', "India")
map.set('USA', "United State of America")
map.set("Fr", 'France')
map.set('IN', "India") // if we again enter india it does not take because it already present
console.log(map);
/* o/p->
Map(3) {
  'IN' => 'India',
  'USA' => 'United State of America',
  'Fr' => 'France'
}
*/
//koi chig agar iterable nhi hai to usko loop me nhi likha ja sakta hai 
/*
for(const key in map){
    console.log(key);
}
*/
// by using for loop
for(const [key,value] of map){
    console.log(key,':-', value);
}


//this syntax of for loop is not valid for all like object we cannot access value of obje by using this
// const myObject = {
//     game1 : 'NFS',
//     game2: 'Spiderman'
// }

// for(const [key, value] of myObject){
//     console.log(key, ':-', value);
// }  // it gives error--------------------------------

// for(const [key, value] of Object.entries(myObject)){
//     console.log(key, ':-', value);
// }
//0/p-> game1 :- NFS--------------------
// game2 :- Spiderman

// for (const key in myObject) {
//   console.log(key, ':-', myObject[key]);
// }
// o/p-> game1 :- NFS--------------------------
// game2 :- Spiderman

const myObject = {
    js: 'javascript',
    cpp: 'C++',
    rb: "rubby",
    swift: "swift by app"
}
for(const key in myObject){
    console.log(`${key} shortcut is for ${myObject[key]}` );
}
// o/p-> js shortcut is for javascript    ----------------------------
// cpp shortcut is for C++
// rb shortcut is for rubby
// swift shortcut is for swift by app
 

//Q can we use infoor loop in array
const programming =["js", "rb", "py", "java","cpp"]


//Syntax of forEach loop------------------------------------
// arrayName.forEach(function (enter variable name to excess elements of array ) {})

//we use forEach loop and call back function  we not enter name of function becauese it is callBack fun
// programming.forEach(function (item) {
//     console.log(item);
// })

//o/p-> --------------------
// js
// rb
// py
// java
// cpp

//using arrow function----------------------------------------------
// programming.forEach( (item) => {
//     console.log(item);
// })

//o/p-> same as above 

// for (const key in programming){
//     console.log(programming[key]);
// }
//o/p-> js    -----------------------
// rb
// py
// java
// cpp

//using function
function printMe(item){
    console.log(item);
}
programming.forEach(printMe);

const myCoding = [
    {
        languageName: "javascript",
        languageFileName: "js"
    },
    {
        languageName: "java",
        languageFileName: "java"
    },
    {
        languageName: "python",
        languageFileName:"py"
    },
]

myCoding.forEach( (item) =>{
    console.log(item.languageName);
})
