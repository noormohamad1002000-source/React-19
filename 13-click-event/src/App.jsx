import React from 'react'


const fruits = (name) =>{
  alert(name)
}
  

const App = () => {

// const fruits = (name) =>{
//   alert(name)
// }
  
  return (
    <div>
      
<button onClick={(  )=>fruits("Apple")} > Click Me! </button>

    </div>
  )
}

export default App
