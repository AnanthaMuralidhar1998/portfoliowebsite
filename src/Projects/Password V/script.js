closedeye.addEventListener('click',()=>{
    var pass = document.getElementById("pass");
    if(pass.value == ""){
        alert("enter password");
    }
    else if(pass.type === "password"){
        pass.type = "text"
        closedeye.classList = "fa-solid fa-eye";
    }else{
        pass.type = "password";
        closedeye.classList = "fa-solid fa-eye-slash";
    }
})