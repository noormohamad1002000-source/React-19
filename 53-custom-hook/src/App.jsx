import React from 'react'
import UseCustomHook from './UseCustomHook'

const App = () => {
  const [value1,toggle] = UseCustomHook(true)
  return (
    <div>
      <button onClick={toggle} > Toggle </button>
      <button onClick={()=>toggle(false)
      } >Hide Heading </button>
      <button onClick={()=>toggle(true)} >Show Heading </button>

      {value1? <h1>This is heading tag</h1>:null }
    </div>
  )
}

export default App
