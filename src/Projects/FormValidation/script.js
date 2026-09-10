form.addEventListener('click',(e)=>{
    e.preventDefault();
    validInputs();
})

const setError = (element,message) =>{
    const parent = element.parentElement;
    const error = parent.querySelector('.error');
    error.innerHTML = message;
}

const setSuccess = (element) =>{
    const parent = element.parentElement;
    const error = parent.querySelector('.error');
    error.innerHTML = "";
}

function validInputs(){
    var firstname = document.getElementById("firstname");
    var lastname = document.getElementById("lastname");
    var password = document.getElementById("password");
    var confirmpassword = document.getElementById("confirmpassword");

    if(firstname.value === ""){
        setError(firstname, "enter first name here...");
    }else{
        setSuccess(firstname)
    }

    if(lastname.value === ""){
        setError(lastname, "enter last name here...");
    }else{
        setSuccess(lastname)
    }

    if(password.value === ""){
        setError(password, "enter password here...");
    }else if(password.value.length <5){
        setError(password, "password must be atleast 6 characters");
    }else{
        setSuccess(password) 
    }

    if(confirmpassword.value === ""){ 
        setError(confirmpassword, "enter the confirm password here...");
    }
    else if(password.value != confirmpassword.value){
        setError(confirmpassword, "password and confirm password should be same");
    }else{
        setSuccess(confirmpassword);
    }
}