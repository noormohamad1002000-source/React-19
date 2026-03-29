import React, { useContext } from 'react'
import { MySubject } from '../SubjectContext'

const Subject = () => {
    const subjectContext = useContext(MySubject)
  return (
    <div style={{background:"skyblue",padding:"10px"}} >
      <h1>Subject is : {subjectContext} </h1>
    </div>
  )
}

export default Subject
