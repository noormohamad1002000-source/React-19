import React, { useEffect, useState } from 'react'

const App = () => {
  const [userData, setUserData] = useState([])
  const [isloading, setIsLoading] = useState(true)

  useEffect(()=>{
    getUserData()
    setIsLoading(false)
  },[])
  
  const getUserData = async ()=>{
    
    
    // setIsLoading(false)
    const url = await(await fetch("http://localhost:3000/users")).json()
    // console.log(url);
    setUserData(url)

  }

  return (
    <div>
<h1> integrated Json ServerAPI and Loader </h1>

      <ul className='list-head list ' >
        <li>Name</li>
        <li>Age</li>
        <li>Email</li>
      </ul>
      {
      isloading?<h1>Data Loading... </h1> :userData.map((item)=>(
          <ul key={item.id} className='list' >
            <li> {item.name} </li>
            <li> {item.age} </li>
            <li> {item.email} </li>
          </ul>
        ))
}
    </div>
  )
}

export default App
