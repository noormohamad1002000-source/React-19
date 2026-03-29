import React, { useRef } from 'react'

const App = () => {

  
  const inputRef = useRef(null)

  function inputBtn() {
    // console.log(inputRef);
    inputRef.current.placeholder = "Enter User Name"
    inputRef.current.value = 125
    inputRef.current.style.color = "red"
    
  }

  function displayInput() {
    (inputRef.current.style.display != "none")?inputRef.current.style.display = "none":inputRef.current.style.display = "inline"
    
  }


  return (
    <div>
      <input ref={inputRef} type="text" placeholder='Enter Your Name' />

      <button onClick={inputBtn} >For Input</button>
      <button onClick={displayInput} >For Display</button>
    </div>
  )
}

export default App
