console.log('chaliya shuru karte hai');

//object
let rectangle = {
    length : 1,
    breadth : 4,

    //behaviour
    draw: function() {
        console.log('drawing rectangle');
    }

};

//pass by value--> copy create hoti hai
// let a = 10;
// let b = a;
// a++;
// console.log(a); //o/p->11
// console.log(b);  //o/p-> 10

//pass by reference ---> copy create nhi hoti hai 
// let a = {value: 10};
// let b = a;
// a.value++;
// console.log(a.value); o/p->11
// console.log(b.value);  o/p->11

let Rectangle = {
    length:2,
    breadth:41,
};

for(let key in Rectangle){
    console.log(key,Rectangle[key]);
}

//if we want to check particular property/element present or not than use this 
if('length' in Rectangle){
    console.log('present');
}
else{
    console.log('absent');
}

//Cloning in JS
//object 1
let src = {
    a:5,
    b:10,
    c:20,
}
let dest = {};
for(let key in src){
    dest[key] = src[key];
}

console.log(src);
src.a++; //increment in a
console.log(dest); 
// o/p-> {a:5, b:10, c:20}

//object 2 
/*
let src = {
    a:10,
    b:15,
    c:25,
};

let src2 = {value: 35};
let dest = Object.assign({},src, src2);

console.log(dest);
src.a++;
comnsole.log(dest);
*/

let date = new Date();
console.log(date);

//use of back ticks(``) -> iske use se hum apne hisab se text ko likh sakte hai 
let message = `my 
name 
is 
piyush 
palecha`;
console.log(message);

let num = [1,4,5,7];
console.log(num);
num.push(39);
console.log(num);

/*
end-> push
beginning -> unshift
middle -> splice
*/

//searching
console.log(num.indexOf(9)); // if not present then return -1

//if we want to check if a number exist in an array
if(num.indexOf(4) != -1)
    console.log("present");
 
console.log(num.includes(4)); // check kr reha hai ki particular element present hai ya nhi 

console.log(num.indexOf(4,2));//4 ye dikha reha  hai kis number ko search kar rahe hai or , 2 ye dikha reha hai ki kis index  se chalu karna hai search karna 

//SEARCHING FOR REFERENCE TYPES 
let courses = [
    {no:1, naam:'love'},
    {no:2, naam:'rahul'}
];

/*
console.log(courses);
//console.log(courses.includes({no:1, naam:'love}));
let course = courses.find(function(course){
    return course.naam ==='love';
});

console.log(course);
*/


//hame is code ko or chota karna chata hu  by using ARROW FUNCTION (=>)
let course = courses.find(course => course.naam === 'kilvish');
// function(course){
//     return course.naam === 'love';
// }

console.log(course); //o/p->undefined

//splice
let num1 = [1,2,3,4,5,6,7];
num1.splice(2,4); //2 index se ye 4 element delete karrdega 
console.log(num1);

//slice
let mark = [10,20,30,40,50,60,70,80];
let sliced = mark.slice(2,6); //ye 2nde index se 6 index tak ke element print karvayega 
console.log(sliced);

//combine using spread operator
let combined = [...num1, ...mark];
console.log(combined);


//for each loop
let arr = [10,20,30,40,50];

//use for print element of array in sequence without forEach loop
// for(let value of arr){
//     console.log(value);
// }

//for each loop
/*
arr.forEach(function(ele){
    console.log(ele);
});
*/

//convert these forEach loop in arrow function
arr.forEach(ele=>console.log(ele));

//joining array
let numbers = [10,20,30,40];
const joined = numbers.join(`,`);
console.log("joined arr: ",joined);//o/p->10,20,30,40


//Mapping arrays
let num0 = [7,8,9,10];
let item = num0.map(value=>'student_no'+ value)
console.log(item);//o/p->["student_no7", "student_no8", "student_no9", "student_no10"]

function sum(num, value, ...args) {
    console.log(args); 
}

sum(14,4,2,34,3,33,5);
/*
let person = {
    fName : 'Love',
    lName : 'Babbar'

};
// console.log(person);

function fullName() {
    return `$ {person.fName} ${person.lName}`
}
*/

//Getter and Setter Method in JS 
let person = {
    fName : 'Love',
    lName : 'Babbar',

    get fullName(){
        return `${person.fName}   ${person.lName}`;
    },
    set fullName(value) {
        let parts = value.split(' ');
        this.fName = parts[0]; 
        this.lName = parts[1];
    }
};
console.log(person.fullName); //using this we call getter method 

person.fullName = 'piyush palecha';
console.log(person.fullName);