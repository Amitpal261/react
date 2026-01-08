let decnum = document.getElementById("dec");
let incnum = document.getElementById("inc");
let numscreen = document.getElementById("num");
let reset = document.getElementById("reset");

let num=0;
decnum.addEventListener("click",function decre(){
if(num>0){
    num--;
    numscreen.innerHTML = num;
};
});

incnum.addEventListener("click",function inc(){

    num++;
    numscreen.innerText = num;

});

reset.addEventListener("click",function reset(){

    num=0;
    numscreen.textContent = num;

});


