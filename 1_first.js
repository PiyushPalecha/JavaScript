console.log("hello pp");
//var, const, let
var a = "king"//declare
var a = 5 //redeclare
a = 3.14 //redefine 

let b ="king" //declare   
//we cant redeclare let 
b = 5

// conversion in JS 
let number = "20";
console.log(typeof number); //o/p  -> string
let valnum = Number(number);
console.log(number); //o/p-> 20
console.log(typeof valnum);// 0/p-> number 

let num = 10
let strname = String(num);
console.log(num);
console.log(typeof strname); //o/p-> String

//operation in JS 
console.log(4+3+2); //o/p->9
console.log("1"+2+4+2); //o/p->1242
console.log(1+2+3+"5"); //o/p-> 65


//array in js
//join
const myArr = [0,1,2,3,4,5];
const newArr = myArr.join(); //--> we join array into new variable but array become string in variable

console.log(myArr);  //o/p->[ 0, 1, 2, 3, 4, 5 ]
console.log(newArr) //o/p-->  0,1,2,3,4,5


//push
/*
const marvel_heros = ["thor", "ironman", "spiderman"];
const dc_heros = ["superman", "batman", "flash"];

marvel_heros.push(dc_heros);   //push fun take hole dc_heros array as a single element 
console.log(marvel_heros);  //o/p-> [ 'thor', 'ironman', 'spiderman', [ 'superman', 'batman', 'flash' ] ]

*/

//concat
const marvel_heros = ["thor", "ironman", "spiderman"];
const dc_heros = ["superman", "batman", "flash"];
const new_heros = marvel_heros.concat(dc_heros);
console.log(new_heros);  //o/p--->[ 'thor', 'ironman', 'spiderman', 'superman', 'batman', 'flash' ]

//other method spred method which is mostly used
const all_newHeros = [...marvel_heros, ...dc_heros]
console.log(all_newHeros);  //o/p-->[ 'thor', 'ironman', 'spiderman', 'superman', 'batman', 'flash' ]


//example of array

//flat() -> isme depth de sakte hai ki arry ke andar kitne array tak flat karna hai ex 2,4, Infinity
const another_arr = [1,2,3,[4,5,6],[7,8,[2,4,5,],9],6,4];
const real_another_arr = another_arr.flat(Infinity); //
console.log(real_another_arr);

//convert string into an array or we also check it is array or not 

console.log(Array.isArray("Hitesh")); //this code o/p-> false becaue it is not array
console.log(Array.from("Hitesh"));  //o/p-> [ 'H', 'i', 't', 'e', 's', 'h' ] it convert into an array 

//IMP *note ->agar ye array nhi bana payega to return karega empty array[]
console.log(Array.from({name: "piyush"})); //o/p-> []  yha hame key dali hai to isko bata na padega convert karne ke liya 


let score1 =100;
let score2 =300;
let score3 =200;
console.log(Array.of(score1,score2,score3)); // create array of this values 


console.log([1,2,3] + [4,5,6]);