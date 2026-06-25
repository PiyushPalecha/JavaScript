//promises

async function greet(){
    //throw "some random error";
    return "hello!";
}
greet()
.then(()=>{
    console.log("promise was resolved");
    console.log("result was: ", result); 
})
.catch((err)=>{
    console.log("promise was rejected with err:", err);
})


//arrow func using async
let demo = async () => {
    return 5;
}