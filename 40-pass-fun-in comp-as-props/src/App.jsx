import React from 'react'
import User from './User'

const App = () => {

  function displayName(name) {
    alert(name)
  }

function alertFun() {
  alert("My name is Sikander")
}
  return (
    <div>
      <User alertFun={alertFun} displayName={displayName} name="sikander" />
      <User alertFun={alertFun} displayName={displayName} name="baji" />
      <User alertFun={alertFun} displayName={displayName} name="abba" />
      <User alertFun={alertFun} displayName={displayName} name="ammi" />
    </div>
  )
}

export default App
