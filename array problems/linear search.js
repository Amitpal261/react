let found = false;

function search(arr,search){
   for(let i=0; i<=arr.length; i++) {
    if(search===arr[i]){
        console.log("ON this index your enter number is present",i);
        found=true;
        break;
    }         
   }
}
 search([1,2,3,4,5,6,7,6], 4);
if(!found){
    console.log("Not present in array");    
}