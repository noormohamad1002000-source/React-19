import React from 'react'

const User = ({peopleData}) => {
    
    const {name,age,email,id} =peopleData
  return (
    <div style={{border: "2px solid  red",    margin: "10px",    padding: "20px",borderRadius: "20px",   width: "300px" }} >
      <h3  > ID: {id} </h3>
      <h3 style={{color: "green"}} > Name :{name} </h3>
      <h3> Age: {age} </h3>
      <h3> Email :{email} </h3>
    </div>
  )
}

export default User
