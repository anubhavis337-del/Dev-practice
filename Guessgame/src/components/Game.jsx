import React, { useEffect } from "react";
import { useState } from "react";
const Game = () => {
  const [number, setRandomNumber] = useState(null);
  const [UserNum, setUSerNum] = useState("");
  const [message, setMessage]=useState("")

  function generateRandom() {
    const num1 = Math.floor(Math.random() * 100) + 1;
    setRandomNumber(num1);
  }
  console.log(number);

  function handleInput(e) {
  const value=e.target.value;
   setUSerNum(value);
   

   if(value===""){
    setMessage("")
   }
   else if(Number(value)>number){
    setMessage("too high")
    // setUSerNum("")

   }
    else if(Number(value)<number){
      setMessage("too low")
    }
    else if(Number(value)==number){
      setMessage("correct guess")
    }
    else{
      setMessage("Enter a valid number")
    }
    
 
    // console.log(UserNum);
    // // console.log(typeof(UserNum))

    setTimeout(() => {
      setUSerNum("")
    }, 1000)
  }
  return (
    <div>
      <h1>Guess the Number</h1>
      <p>Try to guess the number between 1 and 100!</p>
      <div>
        <button onClick={generateRandom}>Number</button>
        <form>
          <input
            type="number"
            placeholder="type your number"
            value={UserNum}
            onChange={handleInput}
          />
          <p className="mt-4 font-bold"></p>
          {message}
        </form>
      </div>
    </div>
  );
};

export default Game;
