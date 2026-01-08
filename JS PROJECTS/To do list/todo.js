let inputTask = document.querySelector(".input input");
let addbtn = document.querySelector(".addbtn");

addbtn.addEventListener("click", () => {

  if (inputTask.value.trim() === "") return;

  var existingTask = document.querySelector(".addtask:last-of-type");
//  var existingTask2 = document.querySelector(".input:last-of-type");
  const newTask = document.createElement("div");
  newTask.className = "addtask";
  newTask.innerHTML = `
    <input type="checkbox">
    <label>${inputTask.value}</label>
    <button class="deltbtn">×</button>
  `;
  existingTask.after(newTask);
  inputTask.value = "";
});

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("deltbtn")) {

    const task = e.target.closest(".addtask");
    console.log(e.target.closest(".addtask"));
    
    const checkbox = task.querySelector('input[type="checkbox"]');

    if (checkbox.checked) {
      task.remove();
    } else {
      alert("You haven't completed this task yet!");
      task.remove();
    }
  }
});

