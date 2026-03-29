import React, { Suspense } from 'react'
import Users from './Users'
const fetchApi = ()=>fetch("https://jsonplaceholder.typicode.com/users").then((res)=>res.json())

const userResponse = fetchApi()
const App = () => {
  return (
    <div>
      <h1> Call REST API with USE API</h1>
<Suspense fallback={<p>Loading...</p>} >
  <Users userResponse={userResponse} /> 
</Suspense>
    </div>
  )
}

export default App
