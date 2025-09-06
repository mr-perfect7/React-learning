//PROMISE-1
new Promise(function(resolve,reject){
    setTimeout(function(){
        console.log("Async Task");
        resolve();
    },1000)
}).then(function(){
    console.log("Async Resolved");
    console.log("----------------------------------------------------");
})



//---------------------PROMISE-2----------------------------------
const promiseTwo = new Promise(function(resolve,reject){
    setTimeout(function(){
        resolve({username:"lucifer",email:"test@gmil.com"})
    },1000)
}).then(function(user){
    console.log(user);
    console.log("----------------------------------------------------");
})


//---------------------PROMISE-3------------------------------------
new Promise(function(resolve,reject){
    setTimeout(function(){
        let error = false;
        if(!error){
            resolve({username:"lucifer", password:"1234"});
        }else{
            reject("ERROR!!");
        }
    },1000)
})
.then((user)=>{
    return user.username
    
})
.then((username)=>{
    console.log(username);
    
})
.catch(function(error){
    console.log(error);
    
})
.finally(()=>{
    console.log("Finallythe promise is resolved or rejected!");    
    console.log("----------------------------------------------------");
})

// -------------------------PROMISE-4------------------------------
const promiseFour = new Promise(function(resolve,reject){
    setTimeout(function(){
        let error = true
        if (!error) {
            resolve({username:"JAVA",password:"123"})
        } else {
            reject("ERROR : JS went wrong!!")
        }
    },1000)
})
async function promiseFourConsumed(){
    try {
        const response = await promiseFour
        console.log(response);
        console.log("----------------------------------------------------");
    } catch (error) {
        console.log(error);    
        console.log("----------------------------------------------------");
    }
}
promiseFourConsumed()


// ---------------------------EXAMPLE USE Type-1------------------------------
async function getAllUsers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await response.json()
        console.log(data);
        console.log("----------------------------------------------------");
    } catch (error) {
        console.log(error);    
        console.log("----------------------------------------------------");
    }
}
getAllUsers()

// ---------------------------EXAMPLE USE Type-2------------------------------
fetch('https://jsonplaceholder.typicode.com/users')
.then((res)=>{
    return res.json()
})
.then((data)=>{
    console.log(data);   
})
.catch((error)=>console.log(error))