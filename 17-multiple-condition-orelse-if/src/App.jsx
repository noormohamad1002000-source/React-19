import React from 'react'
import { useState } from 'react'

const App = () => {
const [count, setCount] = useState(1)

  return (
    <div>
      <h1>Multiple condition</h1>

      <h1> {count} </h1>
      <button onClick={()=> setCount(count+1) } >Click to change count</button>

     {
       count=== 0?<h1> Condition 0</h1>
       :count=== 1?<h1> Condition 1</h1>
       :count=== 2?<h1> Condition 2</h1>
       :count=== 3?<h1> Condition 3</h1>
       :count=== 4?<h1> Condition 4</h1>
       :count=== 5?<h1> Condition 5</h1>
       :count=== 6?<h1> Condition 6</h1>
      //  :count=== 7?<h1> {setCount (0)} </h1>
       : <h1>other Condition</h1>

     }
    </div>
  )
}

export default App

