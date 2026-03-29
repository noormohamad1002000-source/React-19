import React, { useState } from 'react'

const AdvGenderSelection = () => {
    const options = ["Male", "Female", "Other"];

    const [gender, setGender] = useState("female");

    const handleChange = (event) => {
    setGender(event.target.value);
  };
  return (
    <div>
      {options.map((option) => (
  <label key={option}>
    <input
      type="radio"
      name="gender"
      value={option.toLowerCase()}
      checked={gender === option.toLowerCase()}
      onChange={handleChange}
    />
    {option}
  </label>

))}
<h4> selected Gender : {gender} </h4>
    </div>
  )
}

export default AdvGenderSelection


