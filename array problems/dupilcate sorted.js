let arr= [1,2,4,2,3,3,54,34,33,43,32];
console.log(arr);

arr.sort((a,b)=>a-b)
console.log(arr);


for(let i=0; i<arr.length;i++){
    if(arr[i]!== arr[i+1]){
        console.log(arr[i]);        
    }  
}

