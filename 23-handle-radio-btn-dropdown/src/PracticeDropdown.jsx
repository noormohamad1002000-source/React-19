import React, { useState } from 'react'

const PracticeDropdown = () => {

const [city, setCity] = useState("bihar")

function selectedCity(event) {
    setCity(event.target.value)
}

  return (
    <div>
        <h4> Select City</h4>
      <label htmlFor="city">
        <select onChange={selectedCity}   defaultValue={"bihar"} name="city" id="city">
            <option value="delhi">Delhi</option>
            <option value="bihar">Bihar</option>
            <option value="up">UP</option>
            <option value="mp">MP</option>
        </select>
      </label>

      <h4>Selected city : {city}</h4>
    </div>
  )
}

export default PracticeDropdown
