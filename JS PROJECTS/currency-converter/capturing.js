let btn = document.querySelector(".number");
let t = document.querySelector(".text");
btn.addEventListener("click",(e)=>{
    e.stopPropagation();
    t.innerText= e.target.value;
    console.log(e.currentTarget);
    console.log(e.target);
})