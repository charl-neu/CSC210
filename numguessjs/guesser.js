var randNum = Math.floor( Math.random() * 100 ) + 1
console.log(randNum)
var guesses = 0

document.getElementById('guess_button').addEventListener('click', evt => {
     let guess = document.getElementById('my_input').value;
     document.getElementById('my_input').value = ""; 
     let result = document.getElementById('result')
     let guessint = Number(guess)

     if ((1 <= guessint && guessint <= 100) && Number.isInteger(guessint)){
        guesses++
        if (guessint > randNum) {
            result.textContent = "Too High! try again."
        } else if (guessint < randNum) {
            result.textContent = "Too Low! try again."
        } else {
            result.textContent = "You got it in " + guesses + " Tries!"
            document.getElementById('victory').style.visibility = 'visible'
        }

     } else {
        result.textContent = "Invalid input. Please input an Integer between 1 and 100."
     }

});

document.getElementById('reset_button').addEventListener('click', evt => {
    randNum = Math.floor( Math.random() * 100 ) + 1;
    console.log(randNum)
    guesses = 0
});