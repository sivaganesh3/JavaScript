
const validateform = (event)=>{
    event.preventDefault();

    let msg = document.getElementById("message")

    let username = event.target.username
    let password = event.target.password

    if(username.value === "" && password.value === ""){
        msg.innerHTML = "Enter Correct Username and Password"
        username.style.bordercolor = "red"
        password.style.bordercolor = "red"
    }else if(username === ""){
        msg.innerHTML = "enter username"
        username.style.bordercolor = "red"
    }else{
        msg.innerHTML = "Enter password"
        password.style.bordercolor = "red"
    }
}