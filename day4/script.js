

const change= () =>{
    let display = document.getElementById("display");

    let chars = "0123456789abcef"
    let colot = "#"
    let code= document.getElementById("code")
    for(let i  = 0 ; i < 6 ;i++){
        colot += chars[Math.floor(Math.random() * 16)];

    }
    display.style.backgroundColor = colot;
  display.innerHTML = "ARYA"
    code.innerHTML = colot

}

