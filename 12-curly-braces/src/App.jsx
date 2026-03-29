import React from 'react'

const App = () => {

  // const name = "Sikander"
  let x = 10
  let y = 10

  function sum() {
    return 8 * 6
  }

  function sum1(a, b, c = 4) {
    return a + b + c
  }


  function oprations(a, b, op) {
    if (op === "+") {
      return a - b
    } else if (op === "-") {
      return a + b
    } else {
      return a * b
    }
  }


  const data = {
    name: "Sikander",
    age: 22,
    class: "9th",
    roll_no: 25
  }


  const data1 = [ "Sikander", 22,"9th",25 ]

  return (
    <div>
      <h1> {name ? name : "user not found"} </h1>
      <h1> {x + y} </h1>
      <h1> {sum()} </h1>
      <h1> {sum1(5, 5, 5)} </h1>

      <h1> {oprations(8, 9, "-")} </h1>

      <div  style={{ border: '1px solid red', padding: '10px' }} >
        <h1> {data.name} </h1>
        <h1> {data.age} </h1>
        <h1> {data.class} </h1>
        <h1> {data.roll_no} </h1>
      </div>

      <div>
        <h1> {data1[0]  } </h1>
        <h1> {data1[1]  } </h1>
        <h1> {data1[2]  } </h1>
        <h1> {data1[3]  } </h1>
      </div> 


    </div>
  )
}

export default App
