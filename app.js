var secretNumber = 56;
var attempts = 3;

    function checkGuess() {
        var userGuess = document.getElementById("guess").value;

        if (userGuess === "") {
            document.getElementById("message").innerText = "Number enter karo!";
            return;
        }

        if (attempts > 0) {
            attempts--;

            document.getElementById("attempts").innerText = attempts;

            if (userGuess == secretNumber) {
                document.getElementById("message").innerText = "🎉 Correct! Tum jeet gaye!";
            }
            else if (attempts === 0) {
                document.getElementById("message").innerText =
                    "Game Over! Secret number 56 tha";
            }
            else if (userGuess > secretNumber) {
                document.getElementById("message").innerText =
                    "Too High! Dobara try karo";
            }
            else {
                document.getElementById("message").innerText =
                    "Too Low! Dobara try karo";
            }
        }
    }

    function resetGame() {
        attempts = 3;
        document.getElementById("attempts").innerText = attempts;
        document.getElementById("guess").value = "";
        document.getElementById("message").innerText = "";
    }