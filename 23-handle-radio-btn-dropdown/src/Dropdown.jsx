import  { useState } from 'react'

const Dropdown = () => {

     const [city, setCity] = useState("")

  function handleSelection(event) {
    setCity(event.target.value)

  }
  return (
    <div>
      <h4>Select City </h4>
      <label htmlFor="city-dropdown">Select a city </label>
      <select id="city-dropdown" onChange={handleSelection} defaultValue={"delhi"} >

        <option value="" disabled>-- Choose a City --</option>
        <option value="noida">Noida</option>
        <option value="gurgaon">Gurgaon</option>
        <option value="delhi">Delhi</option>
        <option value="bihar">Bihar</option>
      </select>

      <h4>Selected city : {city} </h4>
    </div>
  )
}

export default Dropdown
