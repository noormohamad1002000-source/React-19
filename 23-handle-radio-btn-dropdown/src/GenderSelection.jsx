import React, { useState } from 'react'

const GenderSelection = () => {

const [gender, setGender] = useState("female") 

function selectGender(event) {
  setGender(event.target.value);
  
}

  return (
    <div>
      <label htmlFor="male">
        <input onChange={selectGender} checked={gender=="male"}
          type="radio" value={"male"} name="gender" id="male" />Male
      </label>

      <label htmlFor="female">
        <input onChange={selectGender} type="radio" name="gender"
          checked={gender=="female"} value={"female"} id="female" />Female
      </label>

      <label htmlFor="others">
        <input onChange={selectGender} type="radio" name="gender" 
          checked={gender=="others"} id="others" value={"others"} />Others
      </label>

      <h4>Selected Gender : {gender} </h4>

    </div>
  )
}

export default GenderSelection


