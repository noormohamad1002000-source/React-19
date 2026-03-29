import React, { useState } from 'react'

const PracticeSkill = () => {

const [skills, setSkills] = useState([])

function handleCheck(event) {
  // console.log(event.target.checked);
  const {value,checked} = event.target

  if (checked) {
    setSkills([...skills,value])
    console.log(skills)
  }else{
    setSkills(skills.filter((item)=>{
      (item!=value)
    }))
  }
}


  return (
    <div>
      <h1>Handle checkbox</h1>

      <label htmlFor="Php">
        <input onChange={handleCheck} type="checkbox" name="Php" id="Php" value={"Php"} />Php
      </label>
      <br /><br />

      <label htmlFor="js">
        <input onChange={handleCheck} type="checkbox" name="js" id="js" value={"js"} />Js
      </label>
<br /><br />
      <label htmlFor="Html">
        <input onChange={handleCheck} type="checkbox" name="Html" id="Html" value={"Html"} />Html
      </label>
<br /><br />
      <label htmlFor="TailwindCss">
        <input onChange={handleCheck} type="checkbox" name="TailwindCss" id="TailwindCss" value={"TailwindCss"} />Tailwind Css
      </label>

      <h3>{skills.toString()}</h3>
    </div>
  )
}

export default PracticeSkill
