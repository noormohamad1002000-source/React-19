import React from 'react'
import User from './User'
import Wrapper from './Wrapper'

const App = () => {
  return (
    <div>
      <h1>Props in React js</h1>

      <Wrapper  color="orange"  >
        <h1> Hello Everyone </h1>
      </Wrapper>


      <Wrapper  >
        <h1> Hello Baji </h1>
      </Wrapper>


      
      <Wrapper >
        <h1> Hello Ammi </h1>
        <h1 style={ {color: "blue" }} > Hello Abba </h1>
      </Wrapper>

      {/* <User  name = "Sikander" />
      <User  name = "Baji" />
      <User   />
      <User   />
      <User  name = "Abba" />
      <User  name = "Ammi" /> */}



    </div>
  )
}

export default App
