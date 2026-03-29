import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';

const App = () => {

const [counter, setCounter] = useState(0)
const [data, setData] = useState(0)



  function callOnce() {
    console.log("callOnce function called");
    
  }
useEffect(() => {
  
  callOnce()
}, [data])


counterFunction()
function counterFunction() {
  console.log("counterFunction", counter);
  
}



  return (
    <div>
      <h1> useEffect Hook</h1>

      <button onClick={()=>{
        setCounter(counter+1)
      }}  > counter {counter}</button>

      <button onClick={()=>{
        setData(data+1)
      }}  > data {data}</button>
    </div>
  )
}

export default App
