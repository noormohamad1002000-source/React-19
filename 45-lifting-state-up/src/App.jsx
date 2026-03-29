import React, { useState } from 'react'
import Display from './Display'
import AddUser from './AddUser'

const App = () => {
  const [user, setUser] = useState("")
  return (
    <div>
      <h1>Display User {user} </h1>

      <AddUser setUser={setUser} />
<hr />
      <Display user={user} />
    </div> 
  )
}

export default App
