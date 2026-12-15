import React, { useEffect } from "react";
import { useState } from "react";
const Game = () => {
  const [number, setRandomNumber] = useState(null);
  const [UserNum, setUSerNum] = useState("");
  const [message, setMessage] = useState("");
  const [count, setCount]=useState(0)


  function generateRandom() {
    const num1 = Math.floor(Math.random() * 100) + 1;
    setRandomNumber(num1);
  }
  // console.log(number);

  function uservalue(e) {
    const input = e.target.value;
    setUSerNum(input);
  }

  // console.log(UserNum);

  function handleInput(e) {
    if (UserNum>=1 && UserNum<=100) {
      setMessage("enter number");
    
    if (UserNum > number) {
      setMessage("too high"); 

    } else if (UserNum < number) {
      setMessage("too low");
    } else if (UserNum == number) {
      setMessage("correct guess!!!!");

    } else {
      setMessage("enter a valid number");
    }
      setUSerNum("")
    handleCount()
  }
  }
    function handleCount(){
      if(UserNum>=1 && UserNum<=100){
        setCount(count+1)
        console.log("f called")
      }
    }
      // console.log(count)

    function allclear(){
     setCount(0)
     


    }
    // console.log(UserNum);
    // // console.log(typeof(UserNum))
  //  setMessage("")

  
  return (
   <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-10">
  <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 text-center">

    <div className="text-5xl mb-4">🎯</div>

    <h1 className="text-3xl font-extrabold text-slate-800 mb-3">
      Guess the Number
    </h1>

    <p className="text-slate-500 text-sm mb-8">
      Try to guess the number between 1 and 100!
    </p>

    <button
      onClick={generateRandom}
      className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 rounded-xl transition duration-300 mb-6"
    >
      Generate Number
    </button>

    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
    >
      <input
        type="number"
        placeholder="Enter your guess..."
        value={UserNum}
        onChange={uservalue}
        className="w-full border-2 border-slate-200 focus:border-violet-500 outline-none rounded-xl px-4 py-3 text-center text-lg text-slate-800 transition"
      />

      <button
        onClick={handleInput}
      
        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-xl transition duration-300"
      >
        Check Number
      </button>

      <div className="mt-6 min-h-12 rounded-xl bg-violet-50 p-4 text-violet-700 font-semibold">
        {message}
      </div>
      <div>
      <h1>  Attempts:{count}</h1>
      </div>
    </form>

    <p className="text-xs text-slate-400 mt-6">
      Keep guessing until you find the right number!
    </p>

  </div>
</div>
  )
}
export default Game;
