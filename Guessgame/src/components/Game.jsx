import React, { useEffect } from "react";
import { useState } from "react";
const Game = () => {
  const [number, setRandomNumber] = useState(0);
  // const [Rmsg, setRmsg] = useState("");
  const [UserNum, setUSerNum] = useState("");
  const [message, setMessage] = useState("");
  const [count, setCount] = useState(0);
  const [Wongame, setWinner] = useState(false);
  const [inputField, setInputfield] = useState(true);

  function generateRandom() {
    const num1 = Math.floor(Math.random() * 100) + 1;
    setRandomNumber(num1);
    setInputfield(false);
    alert("Number Generated");
  }
  // console.log(number);

  function uservalue(e) {
    const input = e.target.value;
    setUSerNum(Number(input));
  }

  // console.log(typeof UserNum);

  function check() {
    if (UserNum > "100") {
      setMessage("Enter a number between 1-100");
    } else {
      hanldeComparison();
    }
  }

  function hanldeComparison(e) {
    if (UserNum > number) {
      setMessage("too high");
    } else if (UserNum < number) {
      setMessage("too low");
    } else if (UserNum == number) {
      setMessage("correct guess!!!!");
      setWinner(true);
    } else {
      setMessage("enter a valid number");
    }
    setUSerNum("");
    handleCount();
    setUSerNum("");
  }

  function handleCount() {
    if (UserNum >= 1 && UserNum <= 100) {
      setCount(count + 1);
      // console.log("f called");
    }
  }
 // console.log(count);

  function reset() {
    setRandomNumber(0);
    setCount(0);
    setMessage("");
    setUSerNum("");
    setWinner(false);
  }
 

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 text-center">
        <div className="text-5xl mb-4">🎯</div>

        <h1 className="text-3xl font-extrabold text-slate-800 ">
          Guess the Number
        </h1>

        <div className="mt-5 mb-5  inline-block bg-[#F6F1FA] text-[#806B96] px-5 py-2 rounded-full text-sm font-medium">
          Guess a number between 1 - 100
        </div>
        <button
          onClick={generateRandom}
          className="w-full bg-violet-600 hover:bg-violet-400 text-white font-semibold py-3 rounded-xl transition duration-300 "
        >
          Generate Number
        </button>

        {/* <div className=" min-h-12 rounded-xl bg-violet-50 p-4 text-violet-700 font-semibold">
          {Rmsg}
        </div> */}
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <input
            type="number"
            placeholder="Enter your guess..."
            value={UserNum}
            onChange={uservalue}
            disabled={inputField}
            className="w-full border-2 border-slate-200 focus:border-violet-500 outline-none rounded-xl px-4 py-3 text-center text-lg text-slate-800 transition mt-4"
          />

          <button
            // onClick={hanldeComparison}
            onClick={check}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-xl transition duration-300 "
          >
            Check Number
          </button>

          <div className="min-h-16 flex items-center justify-center rounded-2xl bg-[#F7F2FA] border border-[#EEE6F4] p-4">
            <p className="text-[#806B96] font-semibold">
              {message || "Your result will appear here!"}
            </p>
          </div>
          <div className="flex items-center justify-between bg-[#FAF8FC] border border-[#F0EBF4] rounded-2xl px-5 py-4">
            <div className="text-left">
              <p className="text-xs text-black font-semibold uppercase tracking-wider">
                Your Attempts
              </p>
              <p className="text-sm text-black mt-1">Keep trying!</p>
            </div>

            <div className="w-12 h-12 rounded-xl bg-[#EEE7F5] flex items-center justify-center text-black text-xl font-bold">
              {count}
            </div>
          </div>
        </form>

        {/* winner  */}

        {Wongame ? (
          <div className="absolute inset-0 z-10 flex items-center justify-center p-5 border-2">
            <div className="w-100 bg-gray-200 rounded-3xl p-7 shadow-xl border border-black flex flex-col items-center gap-4 ">
              <div className="w-24 h-24 bg-[#FBF4E7] rounded-full flex items-center justify-center text-6xl">
                🏆
              </div>

              <h1 className="text-3xl font-bold text-black">YOU WON!</h1>

              <p className="text-black font-medium">Congratulations!</p>

              <div className="w-full bg-[#F7F2FA] rounded-2xl p-4">
                <p className="text-sm text-black">Total Attempts</p>
                <p className="text-3xl font-bold text-black mt-1">{count}</p>
              </div>

              <button
                className="w-full bg-green-600 hover:bg-green-300 text-white font-semibold py-3 rounded-xl transition"
                onClick={reset}
              >
                Play Again
              </button>
            </div>
          </div>
        ) : null}
        <p className="text-xs text-slate-400 mt-6">
          Keep guessing until you find the right number!
        </p>
      </div>
    </div>
  );
};

export default Game;
