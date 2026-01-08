

// function getData(data){
//     setTimeout(()=> 
//     console.log(data),2000
//     );
// }

// getData(1);
// getData(2);
// getData(3);
// getData(4);
// getData(5);

//THIS PRINT ALL OUTPUT IN ONCE , BUT WE WANT 2s DELAY EACH TIME 

// function getData(data,callback){
//     setTimeout(()=> {
//         console.log(data)
//         if(callback){
//             callback();
//         }
//     },2000);
 

// }
// CALLBACK HELL
// getData(1, ()=>
//     getData(2, ()=> 
//         getData(3 , ()=> 
//             getData(4, ()=> 
//                 getData(5)))));

//NOW WE SUCESSFULLY DONE WHAT WE WANT , BUT 
//HERE THIS VERY UNDRAMATIC OR MAKE CODE MORE COMPLEX SO SIMPLY WE USE PROMISE 


// PROMISE ARE SOLUTION OF CALLBACK HELL, PROMISE IS FOR "EVENTUALLY" COMPLETION OF TASK.
// let pr = new Promise((resolve, reject)=>{
// console.log("i am a promise");
// resolve("Success");

// });


// function getData(data,callback){
//     return new Promise((resolve, reject) => {
//           setTimeout(()=> {
//         console.log(data)
//         resolve("succesfull")
//         if(callback){
//             callback();
//         }
//     },5000);  
//     })

// }


// let getPromise = ()=> {
//     return new Promise((resolve,reject )=>{
//         console.log("promise fullfilled");
//         reject("rejected")
//     })
// }

// let showPromise = getPromise();
// showPromise.then ((res)=>{
//     console.log("promise successfully", res);
    
// })

// showPromise.catch((rej)=>{
//     console.log("promise rejected",rej);
    
// })



function getData(data){
    return new Promise((resolve, reject) => {
        setTimeout(()=> {
        console.log(data)
        resolve("succesfull")
    },2000);  
    })
}

//HERE WE DO SAME WORK WITH PROMISES........
// THIS IS CALLED PROMISE CHAIN......

// let showPromise = getData(1);
// showPromise.then((res)=> {
// console.log(res);
// let showPromise1 = getData(2);
// showPromise1.then((res)=> {
// console.log(res);
// })
// })


// WE CAN ALSO DO WITHOUT SIORING IN VARIABLE.......

// getData(1).then((res)=> {
// console.log(res);
// getData(2).then((res)=> {
// console.log(res);
// })
// })


// WE CAN USE THIS WITH RETURN STATEMENT......

// getData(1)
// .then((res)=>{
//     return getData(2)
// .then((res)=>{
//     return getData(3)
// })
// })



//THIS ALSO NOT GOOD TO SOLVE THIS KIND OF PROBLEM'S
// WE HAVE MORE EFFICIENT WAY TO SOLVE THIS PROBLEM WITH ASYNC/ AWAIT.....
// LET'S LEARN 

function api(data){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
        console.log("Weather data",data);
        resolve("success")    
    },2000)
    })
}

(async function (){
    console.log("fetching data1...");
    await api(1);
    console.log("fetching data2...");
    await api(2);
    console.log("fetching data3...");
    await api(3);
    console.log("fetching data4...");
    await api(4);
    console.log("fetching data5...");
    await api(5);
})();
