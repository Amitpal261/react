let render = document.querySelector("#btn");
let input = document.querySelector("#input");
let text = document.querySelector("#text");
let sumbit = document.querySelector("#sumbitId");

const colors = [
    "Red", "Blue", "Green", "Yellow", "Purple",
    "Orange", "Pink", "Brown", "Black", "White",
    "Gray", "Cyan", "Magenta", "Lime", "Indigo",
    "Violet", "Gold", "Silver", "Maroon", "Navy",
    "Olive", "Teal", "Coral", "Crimson", "Aqua",
    "Beige", "Lavender", "Mint", "Peach", "Salmon",
    "Turquoise", "Tomato", "Chocolate", "Khaki", "Plum",
    "Orchid", "Azure", "Ivory", "Tan", "HotPink",
    "DeepPink", "SlateBlue", "ForestGreen", "SkyBlue",
    "FireBrick", "SeaGreen", "RoyalBlue", "DodgerBlue",
    "LightCoral", "DarkOrange"
];

render.addEventListener("click", function ren(){
    const randomIndex = Math.floor(Math.random()*colors.length);
    const randomColor= colors[randomIndex];
    text.textContent = "Your Color : "+ randomColor;
    document.body.style.background = randomColor;
    
    
})
sumbit.addEventListener("click", function ren(){
    const randomColor= input.value.trim();
    text.textContent = "Your Color : "+ randomColor;
    document.body.style.background = randomColor;
    console.log(randomColor);
    
})