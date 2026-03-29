import React from 'react'

const User = ({alertFun,displayName,name}) => {
    // console.log(alertFun);
    
  return (
    <div>
      <button onClick={()=>alertFun()} > Click for info </button>
      <button onClick={()=>displayName(name)} > Get user {name} </button>
    </div>
  )
}

export default User
