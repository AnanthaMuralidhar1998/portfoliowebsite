var random = Math.ceil(Math.random()*100);

function guess(){
    var guessNumber = document.getElementById("guessNumber").value;

    if(guessNumber == ""){ 
        alert("enter the data inside the input field");
    } else{
        var randomNumber = parseInt(guessNumber, 10);

        if(randomNumber > random){
            alert("high")
        }else if(randomNumber < random){ 
            alert("low")
        }else{
            alert("correct") 
        }
    }
} 