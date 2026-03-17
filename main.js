const btn = document.getElementById("toggleButton");
const btnText = btn.innerText;
btn.addEventListener("click", () => {
    if(document.body.classList.toggle("dark")){
        btn.innerText = "Toggle Light Mode";
    }
    else {
        btn.innerText = btnText;
    }
})