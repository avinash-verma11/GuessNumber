
import React, { useState } from 'react'

const App = () => {

  const num = 67;

  const [answer, setAnswer] = useState(false);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("Guess The Number Between 0 to 100");

  const checkNumber = () => {

    if (guess === "") {
      setMessage("Please enter a Number.");
    }
    else if (Number(guess) > num) {
      setMessage("Enter Lower number.");
    }
    else if (Number(guess) < num) {
      setMessage("Enter higher Number.");
    }
    else {
      setMessage("Congratulations! You guessed the number.");
      setAnswer(true);
    }
  };

  return (
    <div className='main'>
      <div className="top">
        <h1>Guess the Number</h1>
        <p>{message}</p>
      </div>

      <div className="guess">
        <p>{answer ? num : "?"}</p>
      </div>

      <div className="input-section">
        <h3>Try Your Luck!! Guess The Number</h3>

        <input
          type="number"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
        />

        <button onClick={checkNumber}>Check</button>
      </div>
    </div>
  )
}

export default App
