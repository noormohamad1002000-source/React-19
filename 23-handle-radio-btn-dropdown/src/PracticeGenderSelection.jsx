import React, { useState } from 'react'

const PracticeGenderSelection = () => {
    const [gender, setGender] = useState("female")

    function selectGender(event) {
        console.log(event.target.value);
        
        setGender(event.target.value)
    }

  return (
    <div>

        <h1>Select Gender</h1>
    <label htmlFor="male">
        <input onChange={selectGender} value={"male"} checked={gender=="male"}  type="radio" name="gender" id="male" />Male
        </label>  

        <label htmlFor="female">
        <input onChange={selectGender} value={"female"} checked={gender=="female"} type="radio" name="gender" id="female" />Female
        </label>

        <label htmlFor="others">
        <input onChange={selectGender}  value={"others"} checked={gender=="others"} type="radio" name="gender" id="others" />Others
        </label>

        <h3> Selected Gender : {gender} </h3>
    </div>
  )
}

export default PracticeGenderSelection
