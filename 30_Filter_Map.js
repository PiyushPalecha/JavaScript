// lec 30  Filter map and reduce in js---------------------

// const coding = ["js","ruby", "java", "python", "cpp"]
// coding.forEach( (item) => {
//     console.log(item) ;
// })
// o/p->
// js
// ruby
// java
// python
// cpp

/*
//filter :-> means jo true hoga vo hi pass hoga array me ------------------------
const myNums = [1,2,3,4,5,6,7,8,9,10]

//imp -> num>4 agar me {} iske andar nhi likh ta to return likhne ki jarurat nhi thi

// const newNums = myNums.filter( (num) =>{
//     return num > 4
// })
// console.log(newNums);  //o/p-> [ 5, 6, 7, 8, 9, 10 ]

//method 2 using forEach loop -------------------------------
// const newNums = [];
// myNums.forEach( (num) => {
//     if(num > 4){
//         newNums.push(num)
//     }
// })
// console.log(newNums);  //[ 5, 6, 7, 8, 9, 10 ]

*/
//map:  ------------------
const myNumbers = [1,2,3,4,5,6,7,8,9,10]
// const newNums = myNumbers.map( (num) => num + 10) //using without scope
// const newNums = myNumbers.map( (num) => {
//     return num+10

// }) //using scope O/p same but in scope use return keyword 
// console.log(newNums); //o/p-> [11, 12, 13, 14, 15, 16, 17, 18, 19, 20]

//chaining :-> it meanms use multiple methodes together ex map().filter() , map.().map()....--------------------------------------------
// const newNums = myNumbers.map( (num)=> num*10 ).map( (num) => num +10)
//or we can wwrite like this 
const newNums = myNumbers
                .map( (num)=> num*10 ) 
                .map( (num) => num +1)
                .filter( (nums) => nums > 40) //if we use filter then O/P->[41, 51,  61, 71,81, 91, 101]
console.log(newNums); //o/p->without using filter [11, 21, 31, 41,  51,61, 71, 81, 91, 101]
/*
its execution like this myNumbers array go into map1 each num mul with 10 this updated elemnets of aray of map 1 go inside map 2 after that its instruction execute then elements of array go into console
*/ 


//reduce method: -------------------------------------
const myNums = [1,2,3]
const myTotal = myNums.reduce(function (acc, currval) {

    //this given below lines we not write it not effect over code we use this for over understanding purpose
    // we write this for how over code internally work how acc take value
    console.log(`acc:: ${acc} and currval: ${currval}`);
    // o/p-> acc:: 0 and currval: 1
    // acc:: 1 and currval: 2
    // acc:: 3 and currval: 3

    return acc + currval //yha accumalator ko pata hi nhi hai kha se add karna start kru 
}, 0) //so we write a1 fter scope , 0 yha jo likhenge  us me add hona start hoga currval 
console.log(myTotal); //o/p-> 6

//insted of above code we can use
const myToatl = myNums.reduce( (acc, curr) => acc+curr, 0)
console.log(myTotal); //o/p-> 6   O/p very when we change value of 0 

//example
//it is shoppingCart array with two object
const shoppingCart = [
    {
        itemName : "js course",
        price: 2999
    },
    {
        itemName: "python course",
        price: 999
    },
    {
        itemName: "C++ course",
        price: 3499
    }
]

const priceToPay = shoppingCart.reduce( (acc,item) => acc + item.price, 0);
console.log(priceToPay); //o/p-> 7497   

