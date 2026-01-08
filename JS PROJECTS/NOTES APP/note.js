let create = document.querySelector(".create");
let main = document.querySelector(".main")
let notelist = document.querySelector(".note-list");
render();
function render() {
    create.addEventListener("click", () => {
        const NoteDiv = document.createElement("div");
        const newNote = document.createElement("p");
        const notebtn = document.createElement("button");
        notebtn.className = "deltbtn"
        notebtn.innerText = "DELETE"
        newNote.className = "note";
        newNote.contentEditable = "true"
        notelist.append(NoteDiv);
        NoteDiv.append(newNote);
        NoteDiv.append(notebtn);
        setNode();      
    })
}

notelist.addEventListener("click", (e) => {
            if (e.target.classList.contains("deltbtn")) {
                e.target.parentElement.remove();
                console.log(e.target.parentElement)
                setNode();
            }
        })

function setNode(){
      localStorage.setItem("data",notelist.innerHTML)
      console.log(localStorage);
}
function displaySet() {
     notelist.innerHTML=  localStorage.getItem("data");
    
}
displaySet();
