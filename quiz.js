function checkAnswer(answer){

    if(answer === "correct"){
        document.getElementById("result").innerText = "Correct! 🎉";
    }

    else{
        document.getElementById("result").innerText = "Try again!";
    }

}