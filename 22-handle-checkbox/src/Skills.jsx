import React, { useState } from 'react'

const Skills = () => {

const [skills, setSkills] = useState([])

function hendleCheckBox(event) {
  console.log(event.target.value,event.target.checked)
  
  if (event.target.checked) {
    setSkills([...skills, event.target.value])
  }else{
    setSkills(skills.filter((item)=>{ return (item!==event.target.value)}
    ))
  }
  

  
}

  return (
    <div>
      <h3>select your skills</h3>
      <label htmlFor="PHP">
        <input onChange={hendleCheckBox}  type="checkbox" name="PHP" id="PHP" value={"PHP"} />PHP
      </label>
      <br />
      <label htmlFor="js">
        <input onChange={hendleCheckBox} type="checkbox" name="js" id="js" value={"js"} />JS
      </label>
      <br />
      <label htmlFor="node">
        <input onChange={hendleCheckBox} type="checkbox" name="node" id="node" value={"node"} />Node
      </label>
      <br />
      <label htmlFor="java">
        <input onChange={hendleCheckBox} type="checkbox" name="java" id="java" value={"java"} />Java
      </label>

<h1> {skills.toString()} </h1>
    </div>
  )
}

export default Skills
