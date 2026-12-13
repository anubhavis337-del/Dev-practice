import React from 'react'   
const Game = () => {
    function generateRandomNumber() {
        return Math.floor(Math.random() * 100) + 1;
    }
   console.log(generateRandomNumber())                   
console.log("Game component rendered");
    return (
        <div className="game">
            <h1>Guess the Number</h1>
            <p>Try to guess the number between 1 and 100!</p>
        </div>
    )
}

export default Game;