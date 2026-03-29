import React, { useState } from "react";

const App = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [nameError, setNameError] = useState("");

   function handleSubmit(event) {
  event.preventDefault()  
  }
  
const nameValidate=(e)=> {
  setName(e.target.value)
  console.log(name);
  if ((name.length <=3)&& (name)) {
    setNameError("Name length should be Grater than 3")
  }else{
    setNameError("")
  }
  
}


  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <label htmlFor="name">Name : </label>
        <input type="text" onChange={nameValidate} id="name" />
        <span className="red" > {nameError && nameError} </span>
        <br />
        <br />

        <label htmlFor="password">Password : </label>
        <input
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          id="password"
        />
        <br />
        <br />
        <button type="submit" disabled={nameError} > Submit</button>
      </form>
    </div>
  );
};

export default App;
