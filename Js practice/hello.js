// // var a =10;

// // function house(){

// //      console.log(a);
// //     function kitchen(){
// //          var chair =5;


// //     }
// //      return kitchen;
// // } 

// // const home = house();
// // console.log(home());

// // function CreateBankBalance(){
// //     let balance=5000;
// //     const user = {
// //         deposit :function(amount){
// //             if( typeof amount==="number"&& amount>=0){
// //                 balance += amount;
// //                 return balance

// //             }
// //         },

// //         withdraw :function(amount){
// //             if( typeof amount==="number"&& amount>=0 && balance>= amount){
// //                 balance -= amount;
// //                 return balance

// //             }
// //         },
// //         balanceCheck: function(){
// //             return balance
// //         }
// //     }
// //     return user;
// // }

// // const bank = CreateBankBalance();
// // console.log(bank.deposit(200));
// // console.log(bank.withdraw(300));
// // console.log(bank.balanceCheck());

// // function foo(arg1) {
// //     console.log(arg1);
// // }

// // /* The above function will be
// //    overwritten by the function 
// //    below, and the below function 
// //    will be executed for any number
// //    and any type of arguments */
// // function foo(arg1, arg2) {
// //     console.log(arg1, arg2);
// // }

// // // Driver code
// // foo("Geeks")


// // Creating a class  "foo"
// // class foo {

// //     // Creating an overloadable method/function.
// //     overloadableFunction() {

// //         // Define three overloaded functions
// //         let function1 = function (arg1) {
// //             console.log("Function1 called with"
// //                     + " arguments : " + arg1);
// //             return arg1;
// //         };

// //         let function2 = function (arg1, arg2) {
// //             console.log("Function2 called with"
// //                     + " arguments : " + arg1 
// //                     + " and " + arg2);
// //             return arg1 + arg2;
// //         };

// //         let function3 = function (arg1) {
// //             let concatenated__arguments = " ", temp = " "

// //             // Concatenating all the arguments 
// //             // and storing them into a string
// //             for (let i = 0; i < arg1.length; i++) {
// //                 concatenated__arguments = 
// //                     concatenated__arguments + arg1[i]
// //             }

// //             /* Just ignore this loop and temp letiable, 
// //                we are using this loop to concatenate 
// //                arguments with a space between them */
// //             for (let i = 0; i < arg1.length; i++) {
// //                 temp = temp + " " + arg1[i]
// //             }

// //             console.log("Function3 called with this"
// //                 + " array as an argument : [" + temp + "]");
// //             console.log("Output of log is : ")

// //             // Returns concatenated argument string
// //             return concatenated__arguments; 
// //         };

// //         /* Here with the help of the length of the
// //            arguments and the type of the argument 
// //            passed ( in this case an Array ) we 
// //            determine which function to be executed */
// //         if (arguments.length === 1 
// //                 && Array.isArray(arguments[0])) {
// //             return function3(arguments[0]);
// //         } else if (arguments.length === 2) {
// //             return function2(arguments[0], arguments[1]);
// //         } else if (arguments.length === 1 
// //                 && !Array.isArray(arguments[0])) {
// //             return function1(arguments[0]);
// //         }
// //     }
// // }

// // // Driver Code

// // // Instantiate an object of the "foo" class
// // let object = new foo();

// // // Call the overloaded functions using the
// // // function overloadableFunction(...)
// // // We are passing 1 argument so executes function1
// // console.log(object.overloadableFunction("Geeks"));

// // // We are passing two arguments so executes function2
// // console.log(object.overloadableFunction("Geeks", "for"));

// // // We are passing an array so executes function3
// // console.log(object.overloadableFunction(
// //                 ["Geeks", "for", "Geeks"]));


// // const user = {
// //   name: "Amit",
// //   show() {
// //     console.log(this.name);
// //   }
// // };

// // showName(); // Amit

// // arr1= [3,1,35];
// // arr2= [10,5,0];
// // arr = [...arr1,...arr2];
// // console.log(arr);

// class person {
//     name = "piyush"
//     class = 12
//     age = 17
//     constructor() {
//         this.name;
//         this.age;
//     } 
// } 



// class person2 extends person {   
//       constructor(){
//         super(this.name)
//       }
// }



// const user = {
//   name: "Amit",
// };

// function greet(city) {
//   console.log(`Hello, my name is ${this.name} and I live in ${city}`);
// }

// greet.call(user);


// function myfun (){
//   let a = "i am function"
// return a;

// }
// let Newfun = myfun();
// console.log(Newfun);

// const car = { brand: "Tesla" };

// function showBrand(model) {
//   console.log(this.brand, model);
// }

// // showBrand.call(car, "Model S");
// // showBrand.apply(car, ["Model X"]);

// const fn = showBrand.bind(car, "Model 3");

// fn();


// let stud = {
//   name: "nitin",
//   class: 10,
//   age: 20,

// }
// let stud2 = {
//   name: "soman",
//   class: 10,
//   age: 20,

// }

// function myfunc(city,salary){
//     //let name = "piyush"
//     console.log(`my name is ${this.name} and city is ${city}`)
//     console.log(`my name is ${this.name} and package is ${salary}`)
//   }


//  myfunc.call(stud,"delhi",12)


// class Students{
//   name;
//   class;
//   age;
//   learn(){
//     console.log("stduent is learing");  
//   }
// }

// let stud = new Students;
// stud.name = "nitin"
// stud.age = 20;
// stud.class= 10;

// console.log(stud);

// let stud1 = new Students;
// stud1.name = "piyush"
// stud1.age = 19;
// stud1.class= 10;

// console.log(stud1.name);

// let a = [4, 9, 16, 25];

//  let newarray = a.map((elem , index ,array) => {
//   return elem*2;
// })
// console.log(newarray);

//var a; //declaration
//console.log(a);

// var a= 10; // initiallazation
// console.log(a);

// play();

// function play(){
//   console.log("i am playing!"); // function declaration 

// }

// a();

// var a = function play(){
//   console.log("i am playing!"); // function exppersion 

// }



//let a; //declaration
// console.log(a);

// let a= 10; // initallation
//console.log(a);
// var hello;
// console.log(hello);

// hello();

// var hello = function () {
//   console.log("Hello");
// };

// hello();


// let hello = function () {
//   console.log("Hello");
// };

// {
//   var a = 1;
//   let b = 2;
// }
// console.log(b);
// console.log(a);
 

// setTimeout(() => {
//   console.log(5);
// }, 3000);

// var a = 1;
// var a = 2;
// var a= 3;
// console.log(a);

//   for (var i = 0; i < 3; i++) {
//   setTimeout(() => {
//     console.log(i);
//   }, 3000);
// }

// var a = 10;

// (function () {
//   //var a;
//   console.log(a);
//   var a = 20; //IIVF
// })();

// foo(); 
// function foo() { 
// console.log( 1); 
// } 
// function foo() { 
// console.log(2); 
// }

// function outer() {
//   console.log(a);
//   var a = 5;
//   return function inner() {
//     console.log(a);
//   };
// }
// outer()(); 

// console.log(typeof a); 
// var a = 12; 

// console.log(foo); 
// var foo = 10; 
// function foo() {}


// let x = 5;
// console.log(x++); // post increment 5
// console.log(x);  // 6
// console.log(++x);// pre- increment 7
// console.log( typeof x);//7


// // Pre-increment
// console.log(x--); // post decrement 7
// console.log(x); // 6

// console.log(--x); // pre decrement 5
// console.log(x); // 5

let n1, n2
const res = (n1 = 1, n2 = 2, n1 + n2);
console.log(res);