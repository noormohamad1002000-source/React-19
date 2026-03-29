import React, { useContext } from 'react'
import Student from './Student'
import { MySubject } from '../SubjectContext'

const College = () => {

  const newContext = useContext(MySubject)

  return (
    <div style={{background:"green",padding:"10px"}}>
      <h1> College Components {newContext}  </h1>
      <Student/>
    </div>
  )
}

export default College
