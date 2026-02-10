/*console.log("task1")
setTimeout(()=>{
    console.log("task2")
},3000)
console.log("task3")
*/

/*
let p = new Promise((resolve,reject)=>{
    console.log("task1")
    setTimeout(()=>{
        console.log("task2");
        resolve();
    },3000)
})
.then(()=>{
    console.log("task3");
})
console.log(p)
*/

let products=fetch("https://dummyjson.com/products")
.then((response)=>{
    return response.json()
})
.then((data)=>{
    console.log(data.products)
})
//fetch sends a request to the server
//The server URL is https://dummyjson.com/products
//fetch() does NOT return data immediately
//It returns a promise
//so products is a promise,not products data
//.then() runs after the promise is resolved
//response is a response object
console.log(products)


