// //  let details = function(state, city){
// //         console.log(this.name +" "+ state +" " + city);
        
// //     }
 
// //  let obj1 ={
// //     name : "amit",
// //     age : 89,
// //     designation : "software engineer"
    
// //  }

// //  details.call(obj1,"uttar pradesh","noida");

// //   let obj2 ={
// //     name : "rohit",
// //     age : 89,
// //     designation : "software developer"
// //  }

 
// // // function borrowing 
// //  //details.call(obj2);

// // //apply
// // details.apply(obj1, ["uttar pradesh","noida"]);

// // let newfun = details.apply(obj1, ["uttar pradesh","noida"]);
// // newfun

// // Impure function
// let dis = 20;
// function finalprice(price) {
//    return dis++;
  
// }
// console.log(finalprice(100));

// // pure function
// function finalprice1(price,dis) {
//    return price - dis;
  
// }
// console.log(finalprice1(100,30));


// let x = 5;
// console.log(++x); // Pre-increment
// console.log(x--);
// console.log(x);
//  // Post-decrement (Output: 6, then x becomes 5)

// const employee = {
//     name: "amit",
//     salary : 25000,

//     calcTax(){
//         console.log("10% tax is cut from your salary ");   
//     }
// }

// const karanArjun = {
//      calcTax(){
//         console.log("20% tax is cut from your salary ");   
//     }
// }

// karanArjun.__proto__ = employee;

class Dog {
    name = "catty"
    bark(){
        console.log(this.name, "say woof..");
        
    }
}

let dog1 = new Dog;
dog1.bark();
console.log(dog1.name.length);

// class Dog {
//     constructor(name , sound){
//         this.name = name;
//         this.sound = sound;

//     }
//     bark(){
//         console.log(this.name, "say woof..");
        
//     }

//     get dogname(){
//         return this.name;
        
//     }
//     set dogname (newname){
//         this.name = newname;
//     }
// }

// let dog1 = new Dog("catty","woof");
// dog1.bark();

// dog1.dogname="buddy";
// console.log(dog1.name);
// console.log(dog1.dogname);

// dog1.bark();

// Creating a class  "foo"
// let obj = { name: "Sourav", age: 23 , roll_no:44};
// let keys = Object.keys(obj);

// for (let i = 0; i < 2; i++) {
//   console.log(keys[i] + ": " + obj[keys[i]]);
// }
// console.log(obj.name);

// let obj = {};
// console.log(typeof obj === "object" && obj !== null);