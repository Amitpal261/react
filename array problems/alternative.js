// function alternative(arr){
//    for(let i=0; i<=arr.length; i+=2) {
//     console.log(arr[i]);
//    }
// }

// alternative([1,2,3,4,5,6,7,6]);

let arr= [1,3,4,2,5,2,5,2,4];
let alternative = arr.filter((num, i,arr) => i%2 ===0);
console.log(alternative);
