const passwordBox = document.getElementById("randompassword");
const length = 12;

function generate() { 

    let password = ""; 

    const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowerCase = "abcdefghijklmnopqrstuvwxyz";
    const numbers   = "0123456789";
    const symbols   = "!@#$%^&*()_+[]{}<>?/*-+~`";

    const allchar = upperCase + lowerCase + numbers + symbols; 
    
    while(password.length < length){
        password += allchar[Math.floor(Math.random()* allchar.length)];
    }
    passwordBox.value = password; 
} 

copys.addEventListener('click', () => { 
    passwordBox.select();  
    document.execCommand("copy"); 
})  