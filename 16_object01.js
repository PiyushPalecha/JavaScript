//object in js-->
/*
    we can declare object with two method 1 with literal ,2 constructer jab bhi ham constructer se banate hai to 
    *singleton* ek object banta hai [in short jab bhi object constructer se bane ga to vo object singleton hoga]
    //object.create
*/ 

//#object literals------------------------
//this line is mandatory for create symbole in object 
const mySym = Symbol("key1")

//object  creation
const JsUser = {
    //obj key ko system me string me le ta hai pr hame likh na nhi padta hai "name"
    name: "Piyush",
    "full name" : "Piyush Palecha",
    //syntax to decclare symbole
    [mySym]: "mykey1",
    age: 18,
    location: "udaipur",
    email: "piyushpalecha20003@gmail.com",
    isLoggedIn: false,
    lastLoginDays:["mondsy","saturday"]    
}
//for excess values of object (.method )it is one method which is not good
//console.log(JsUser.email);
console.log(JsUser["email"]); // this method name square notation

//agar hamne key ko bhi string se declare kiya hai example "full name" to hum uske . wale method se usko ecxess nhi kar sakte hai 
//is liya we use one more method name is square notation
console.log(JsUser["full name"]);

//excess symbole from object
console.log(JsUser[mySym]);

//how to change values of object 
JsUser.email = "palechapiyush9@gmail.com";
console.log(JsUser["email"]);

//agar hame chaye  ki koi value change nhi kar paye 
//Object.freeze(JsUser);
JsUser.email = "ppiyush9@gmail.com";

console.log(JsUser); //it print all data of object JsUser

JsUser.greeting = function(){
    console.log("hello Js user}");
}
JsUser.greetingTwo = function(){
    console.log(`hello Js user, ${this.name}`);
}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());

//----------------------------------------------------------------------------------------------------
const tinderUser = new Object();
console.log(trinderUser);

