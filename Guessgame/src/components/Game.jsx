import React, { useEffect } from "react";
import { useState } from "react";
const Game = () => {
  const [number, setRandomNumber] = useState(null);
  const [UserNum, setUSerNum] = useState("");

  function generateRandom() {
    const num1 = Math.floor(Math.random() * 100) + 1;
    setRandomNumber(num1);
  }
  console.log(number);

  function handleInput(e) {
    setUSerNum(e.target.value);
    // console.log(e.target.value)
  }
  console.log(UserNum)

  function handleComparison() {
    if (UserNum > number) {
      console.log("number is too high....");
    } else if (UserNum < number) {
      console.log("number is too low......");
    } else {
      console.log("u did it");
    }
  }
  handleComparison();
  // console.log(handleComparison())

  return (
    <div>
      <h1>Guess the Number</h1>
      <p>Try to guess the number between 1 and 100!</p>
      <button onClick={generateRandom}>Number</button>
      <form>
        <input
          type="number"
          placeholder="type your number"
          onChange={handleInput}
        ></input>
      </form>
    </div>
  );
};

export default Game;
