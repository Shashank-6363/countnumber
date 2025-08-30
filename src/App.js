import { useState } from "react";

function App() {
  // Build a counter with Increment, Decrement, Reset buttons.
  let [counterNumber, setCountNumber] = useState(0);
  let handleIncrementNumbers = () => {
    let newNumber = ++counterNumber;
    console.log(newNumber);
    setCountNumber(newNumber);
  }

  let handleDecrementNumbers = () => {
    let newNumber = --counterNumber;
    console.log(newNumber);
    setCountNumber(newNumber);
  }

  let handleResetNumbers = () => {
    setCountNumber(0);
    console.log(counterNumber);
  }
  return (
    <center>
      <h1>{counterNumber}</h1>
      <button onClick={handleIncrementNumbers}>Increment</button>
      <button onClick={handleDecrementNumbers}>Decrement</button>
      <button onClick={handleResetNumbers}>Reset</button>

    </center>
  );
}

export default App;
