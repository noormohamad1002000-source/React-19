import React from 'react'

const AddUser = ({setUser}) => {
  return (
    <div>
     <input type="text" placeholder='Name' onChange={(e)=>{

        console.log(e.target.value);
        
        setUser(e.target.value)
      }}  />
    </div>
  )
}

export default AddUser
