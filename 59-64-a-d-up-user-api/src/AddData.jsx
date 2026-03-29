import React, { useState } from 'react'

const AddData = () => {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [email, setEmail] = useState('')

  const userAdded = async()=>{
console.log(name, age, email);

if(!name || !age || !email){
  alert("all feilds are required")
  return;
}


const url = "http://localhost:3000/users"
let response = await fetch(url,{
  method :"Post",
  body:JSON.stringify({name,age,email})
})

response= await response.json()

if(response){
  alert("new user added sucessfully!")
  setEmail("")
  setAge("")
  setName("")
}}



  return (
    <div>
      <h1>Add new User</h1>
<div>
  <input type="text"   value={name} onChange={(e)=>setName(e.target.value)} placeholder='Enter Name' /><br /><br />
  <input type="number" value={age} onChange={(e)=>setAge(e.target.value) } placeholder='Enter Number' /><br /><br />
  <input type="email"  value={email} onChange={(e)=>setEmail(e.target.value) } placeholder=' Enter Email ' /><br /><br />
  <button onClick={userAdded} > Add User </button>
</div>

    </div>
  )
}

export default AddData
