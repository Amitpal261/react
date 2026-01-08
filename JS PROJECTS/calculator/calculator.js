let btn= document.querySelector(".btns");
let textshow = document.querySelector(".showoutput");
let resultText = "";
btn.addEventListener("click",(e)=>{
    const value = e.target.value 
    console.log(e.target.value);
    
    console.log(value);

    if (value === "allclear"){
        textshow.innerText ="";
        resultText = "";
        value = 0;
        return
    }

    if (value === "backspace"){
        resultText = resultText.slice(0,-1);
        textshow.innerText= resultText;
        return
    }

    
    if (value === "new"){
        textshow.innerText = "";
        value = 0;
        return
    }

    if (value === "="){
        resultText = eval(resultText);
        textshow.innerText = resultText;

        return
    }

    resultText += value;
    textshow.innerText = resultText;
})

