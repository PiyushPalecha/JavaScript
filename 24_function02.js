//lec 24 ---- immediately invoked function expression (IIFE)
/*
function chai(){
    console.log(`DB Connected`)
}
chai()
*/
//by using IIFE
(function chai(){
    //named IIFE
    console.log(`DB CONNECTED`);
})();   //semicolum lagana padega taki us epata padega ki ye function yha  pr end ho gaya hai

//imp-> global scope ke  polution se problem hotihai  khi bar to us global scope ke variable hai
//uske polution ko hata ne  ke liya IIFE use karte hai 
( () => {
    console.log(`DB CONNECTED TWO`)
})(); //agar yha semi colum nhi lagayenge to next fun run nhi hoga

( (name) =>{
    //unnamed IIFE
    console.log(`DB CONNECTED THREE ${name}`);
}) (`piyush`)



//lec 25----------------------------------------------
// Javascript execution context

/* -> global execution context
-> function execution context
-> eval execution context
=> {}-> memory creation phase
    -> execution phase

    1.global execution -> this
    2. memory phase -> sare variable ko ikata karke rekha jata hai
    3. execution phase -> sare variable ko value assign karke rekha jata hai
    4. return phase -> return value assign karke rekha jata hai
    // screen shot 