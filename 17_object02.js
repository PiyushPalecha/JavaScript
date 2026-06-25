// it is singleton object
// const tinderUser = new Object(); //its create empty object
//console.log(tinderUser);

//it is non singleton object 
// const tinderUser = {}
// console.log(tinderUser);
const tinderUser = {}

tinderUser.id = "123abc"
tinderUser.name = "Sammy"
tinderUser.isLoggedIn = false

console.log(tinderUser);

//object inside object 
const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userfullname:{
            firstname: "piyush",
            lastname: "palecha"
        }
    }
} 
console.log(regularUser.fullname.userfullname);//o/p->{ firstname: 'piyush', lastname: 'palecha' }
// console.log(regularUser.fullname.userfullname.firstname); //o/p-> piyush
 
//---------------------------------------------------------------------------------------------------
//opetional chainning:-> ? use karte hai vo thoda protection kardeta hai 
//ye ham jab    API se response ata hai tab use karte hai 
console.log(regularUser.fullname?.userfullname); 


//merge  two obj----------------------------------------------------------
const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}


//const obj3 = {obj1,obj2}             //o/p->{ obj1: { '1': 'a', '2': 'b' }, obj2: { '3': 'a', '4': 'b' } }
//const obj3 = {...obj1, ...obj2}      //o/p->{ '1': 'a', '2': 'b', '3': 'a', '4': 'b' }

/* we use Object.asssign() -> it is static method copies all enumerable own properties from one or more source objects to a target object
    it return modified target object  
*/
// const obj3 = Object.assign(obj1, obj2) //o/p->{ '1': 'a', '2': 'b', '3': 'a', '4': 'b' }
const obj3 = Object.assign({},obj1, obj2) //o/p same as prev but {} it is optional paramete r we pass in this isse garnty hai ki dono object ki wale combined hojaye gi or o/p correcgt ayega 
console.log(obj3);

//mostly we use this method
const obj4 = {...obj1, ...obj2};
console.log(obj4);


//array ka object------------------------------------------------------------
const users =[
    {
        id:1,
        email:"dml@gmail"
    },
    {
    },
    {
    },
    {
    },
]

users[1].email
console.log(tinderUser);

console.log(Object.keys(tinderUser)) //o/p->[ 'id', 'name', 'isLoggedIn' ]
//conclusion hamne saari kdy ko liya or uuse array me rekh diya 
console.log(Object.values(tinderUser)); //o/p->[ '123abc', 'Sammy', false ]
console.log(Object.entries(tinderUser));//o/p->[ [ 'id', '123abc' ], [ 'name', 'Sammy' ], [ 'isLoggedIn', false ] ]  it return key and val in particular arr

console.log(tinderUser.hasOwnProperty('isLoggedIn'));//it return true if property present

 
//video 18-----------------------------------------------------------------------------
const course ={
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh" 
}

// course.courseInstructor
const {courseInstructor} = course 
console.log(courseInstructor); //o/p->hitesh  

const navbar = (company) => {

}
navbar(company="google")

const{courseInstructor: instructor} = course
console.leg(instructor);
//it is correct formate but it show error
// {
//     "name": "piyush",
//     "coursename" : "js in hindi", 
//     "price": "free"
// }


