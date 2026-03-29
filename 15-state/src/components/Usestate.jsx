import React, { useState } from 'react'

const Usestate = () => {
const [fruit, setFruit] = useState("Apple")

  return (
    <div>

      <h1> {fruit} </h1>
      <button  onClick={()=>{
        setFruit(fruit === "Apple"?"Banana": "Apple")
      }}  >Click to change {fruit === "Apple"?"Banana": "Apple" } </button>
    </div>
  )
}

export default Usestate
