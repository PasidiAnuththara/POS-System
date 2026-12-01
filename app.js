function btnLogin(){
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    console.log(username);
    console.log(password);

    if(username === "admin" && password === "admin00"){
        window.location.assign("homepage.html");
    }else{
        alert("Invalid Username or Password");
        document.getElementById("username").value = "";
        document.getElementById("password").value = "";
    }
}