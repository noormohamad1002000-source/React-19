import React from 'react'
import { useRef } from 'react'
import UserInput from './UserInput'

const App = () => {


  const inputRef = useRef(null)
  

  const updateInput = ()=>{
    // console.log("Helllo");
    inputRef.current.value = 1000
    inputRef.current.style.color = "red"
    inputRef.current.focus()
    
  }
  return (
    <div>
      <h1>Forward ref</h1>

      <UserInput  ref ={inputRef}  />

      <button onClick={updateInput} >Update input feild</button>
    </div>
  )
}

export default App
