import React from 'react'
import { use } from 'react'

const Users = ({userResponse}) => {
    const userData = use(userResponse)
    console.log(userData);
    
  return (
    <div>
      <h1>User List</h1>
      {
        userData?.map((item)=>(
            <div key={item.id}>
                <h1> {item.name} </h1>
            </div>
        ))
      }
    </div>
  )
}

export default Users
