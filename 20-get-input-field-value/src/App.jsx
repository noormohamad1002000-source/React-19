import React, { useState } from 'react'

const App = () => {

  const [input, setInput] = useState("")



  return (
    <div>
      <h1>Get input field value</h1>

      <label htmlFor="">

        <input

          value={input}
          onChange={(e) => {
            // console.log(e.target.value)
            setInput(e.target.value)

          }} type="text" placeholder='Enter your name' />

      </label>

      <h1> {input} </h1>


      <br /><br />
      <button onClick={() => setInput("")} > Clear input </button>

    </div>
  )
}

export default App
