import React from "react";
import Counter from "./Counter";
import { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  const [data, setData] = useState(10);

  const [display, setDisplay] = useState(true);

  function handleDisplay() {
    setDisplay(!display);
  }
  return (
    <div>
      <button onClick={handleDisplay}>Toggle Display</button>
      <br /> <br />
      {display ? <Counter data={data} count={count} /> : null}
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Counter {count}
      </button>
      <button
        onClick={() => {
          setData(data + 1);
        }}
      >
        Data {data}
      </button>
    </div>
  );
};

export default App;
