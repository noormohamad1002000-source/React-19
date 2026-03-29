import React from 'react'
import User from './components/User'
import ArrUser from './components/ArrUser'
import { useState } from 'react'
import Student from './components/Student'

const App = () => {

  // const name = "Sikander"
  // const age = 24
  // const email = "sikander.test@gmail.com"

  const objUser = {
    name: "baji",
    age: 25,
    email: "baji.test@gmail.com"
  }


  const objUser2 = {
    name: "peter",
    age: 20,
    email: "peter.test@gmail.com"
  }

  const objUser3 = {
    name: "Bruce",
    age: 26,
    email: "Bruce.test@gmail.com"
  }

  const arrUser = [
   {
    name: "sikander",
    age: 24,
    email: "sikander.test@gmail.com"
  },
  {
    name: "peter",
    age: 20,
    email: "peter.test@gmail.com"
  },
  {
    name: "Bruce",
    age: 26,
    email: "Bruce.test@gmail.com"
  }

  ]

const [student, setStudent] = useState()

  return (
    <div>
            <h1>Props in React js</h1>

<Student   student ={student} setStudent ={setStudent}  />
      {/* <User name={name} age={age} email={email} /> */}
      {/* <User user={objUser }  />
      <User  user = {objUser2} />
      <User  user = {objUser3} /> */}

      {/* <ArrUser arrData = {arrUser} /> */}
    </div>
  )
}

export default App
