let arr = [1 ,24,3,3,2, 76,3443,2,45,34,99,90,101];
let largest = arr[0];

   for(let i=0; i<=arr.length; i++) {
    if(largest<arr[i]){
        largest = arr[i];
    }                    
   }
let second_largest= 0;
   for(let i=0; i<=arr.length; i++) {
    if(largest>arr[i] && second_largest<arr[i]){
        second_largest = arr[i];
    }   
                  
   }
console.log(largest);
console.log(second_largest);




