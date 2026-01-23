function login(){
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    const msg = document.getElementById("msg");

    // demo credentials
    if((user === "admin" && pass === "1234")||(user==="akash"&& pass==="1234")){
        msg.style.color = "lightgreen";
        msg.innerText = "Login Successful ✅";
    }else{
        msg.style.color = "red";
        msg.innerText = "Invalid Username or Password ❌";
    }
}