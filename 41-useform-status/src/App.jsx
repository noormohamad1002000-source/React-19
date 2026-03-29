import React from 'react'
import Form from './Form'

const App = () => {

  const handleSubmit = async () => {
      await new Promise(res =>setTimeout( res,2000))
      
      
      console.log("submit");
      
  }
  return (
    <div>
      <form action= {handleSubmit} >

     <Form />
      </form>
    </div>
  )
}

export default App
