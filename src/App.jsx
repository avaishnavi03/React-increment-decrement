import { useState } from "react";
import Counter from "./counter";

function App() {
  const [count, setCount] = useState(0);

  function increase() {
    if (count < 10) {
      setCount(count + 1);
    }
  }

  function decrease() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  return (
    <div>
      <h1>Counter</h1>
      <button onClick={increase} disabled={count>=10}>
        Increment
      </button>
      <button onClick={decrease} disabled={count <=0}>
        Decrement
      </button>
      <Counter count={count} />
    </div>
  );
}

export default App;
