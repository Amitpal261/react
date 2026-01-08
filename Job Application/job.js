let toggleBtn = document.querySelector(".toggle");
let container = document.querySelector(".container");
let sumbit = document.querySelector(".sumbit");
sumbit.addEventListener("click", ()=>{
  alert("Your form has been sumbit Successfully");
})

toggleBtn.addEventListener("click", () => {
  if (container.style.display === "none") {
    container.style.display = "block";
    toggleBtn.textContent= "Hide Form"

  } else {
    container.style.display = "none";
    toggleBtn.textContent= "Show Form"
    body.style.backgroundc= "linear-gradient(to right, #f7f4f4, #b5ebf7)";
  }
});
