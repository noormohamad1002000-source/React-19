import React, { useEffect, useOptimistic, useState } from 'react'

const App = () => {
const [name, setName] = useState([])
const [skills, setSkills] = useState([])
const [optSkills,setOptSkills]=  useOptimistic(skills)

useEffect(()=>{getSkills()},[])

const getSkills= async ()=>{
let resp = await fetch("http://localhost:3000/skills")
resp = await resp.json()
console.log(resp);
setSkills(resp)
}




const addSkills = async()=>{

 const id = Math.floor(Math.random()*1000000000000000)

 setOptSkills((prev)=>[...prev,{name,id}])

let resp = await fetch("http://localhost:3000/skills",{
  method: "POST",
  body:JSON.stringify({name,id})
})


const sleep= async(ms)=>{
  return new Promise(res =>setTimeout(res,ms))
}
await sleep(3000)
resp= resp.json()

if (resp) {
  getSkills()
}
}

  return (
    <div>
      <form action= {addSkills} >
        <input type="text" onChange={(e)=>setName(e.target.value)} placeholder='Enter Skills' /><br /><br />
        <button type="submit">Add Skills</button>
      </form>
      {
        optSkills.map((item)=>(
          <h1 key={ item.id} > {item.name} </h1>
        ))
      }
    </div>
  )
}

export default App
