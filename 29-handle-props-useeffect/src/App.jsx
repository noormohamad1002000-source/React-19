import React from "react";
import Counter from "./Counter";
import { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  const [data, setData] = useState(0);
  return (
    <div>
      <Counter data ={data}  count={count} />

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
