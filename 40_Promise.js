const promiseOne = new Promise(function(resolve, reject) {
    setTimeout(function(){
        console.log('Async task is complete');
    }, 1000)
})

//resolve conncetion with .then
promiseOne.then(function(){
    console.log("promise consumed");
})