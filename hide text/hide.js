let hide = document.querySelector("#hide");
let show = document.querySelector("#show");
let text = document.querySelector(".name");
let full= document.querySelector("#full");
let ul= document.querySelector(".ul")
console.log(text);


show.addEventListener('dblclick', function show(){
  full.innerText= full.innerText + " PAL"
  text.innerText= "AMIT"
})

hide.addEventListener('click', function show(){
   text.innerText = ""
})

let li0 = document.createElement("li")
li0.innerText = "Item"
ul.appendChild(li0);

let li1 = document.createElement("li")
li1.innerText = "Item0"
ul.insertBefore(li1,li0);

