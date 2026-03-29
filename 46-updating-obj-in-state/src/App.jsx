import React, { useState } from "react";

const App = () => {
  const [data, setData] = useState({
    name: "Alice",
    age: 30,
    address: {
      street: "123 Maple Avenue",
      city: "Springfield",
      zipCode: "62704",
    },
  });

  const deepCopy = JSON.parse(JSON.stringify(data))

  
  

  return (
    <div>
      <input
        type="text"
        placeholder="Update name"
        onChange={(e) => {
          const value = e.target.value;

          deepCopy.name =value
          setData(deepCopy)

          
          // console.log(value);
          
        }}
      />

       <input
        type="text"
        placeholder="Update city"
        onChange={(e) => {
          const value = e.target.value;
          console.log(value);
          
console.log(deepCopy.address.city);

          deepCopy.address.city =value
          setData(deepCopy)

          
          // console.log(value);
          
        }}
      />

       <input
        type="text"
        placeholder="Update zipCode"
        onChange={(e) => {
          const value = e.target.value;

          deepCopy.address.zipCode =value
          setData(deepCopy)

          
          // console.log(value);
          
        }}
      />

      <h1>Name: {data.name}</h1>
      <h1>city: {data.address.city}</h1>
      <h1>Zopcode: {data.address.zipCode}</h1>
    </div>
  );
};

export default App;
