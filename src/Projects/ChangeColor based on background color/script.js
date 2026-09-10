function moon(){
    document.body.style.backgroundColor = "black";
    var style = document.createElement("style");
    style.innerHTML = `*{color : white}`;
    document.body.appendChild(style); 
}

function sun(){
    document.body.style.background = "white"; 
    var style1 = document.createElement('style');
    style1.innerHTML = `*{color : black}`;
    document.body.appendChild(style1); 
}
