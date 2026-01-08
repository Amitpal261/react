//right rotate
let arr = [1,2,3,4,5,6,7,8,9];
for(let i=0;i<2; i++){
     let last = arr.pop();
     arr.unshift(last);
}
console.log(arr);

//left rotate
let arr1 = [1,2,3,4,5];
for(let i=0;i<2; i++){
     let first = arr1.shift();
     arr1.push(first);
}
console.log(arr1);
