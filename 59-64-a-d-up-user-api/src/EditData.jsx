import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router";

const EditData = () => {
  const home = useNavigate();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const { id } = useParams();

  const url = `http://localhost:3000/users/${id}`;
  const editUser = async () => {

    console.log(id);

    let response = await fetch(url);
   
    response = await response.json();

    console.log(response);

    setName(response.name);
    setAge(response.age);
    setEmail(response.email);

    console.log(name, age, email);

    
  };

  const updateUserData = async () => {
    console.log(name, age, email);

    let response = await fetch(url, {
      method: "PUT",
      body: JSON.stringify({ name, email, age }),
    });

    response = response.json();

    if (response) {
      alert("data has been updated successfully");
    }

    home("/");
  };

  useEffect(() => {
    editUser();
  }, []);
  return (
    <div>
      <h1>Edit User Data</h1>
      <div>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Edit Name"
        />
        <br />
        <br />
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Edit Age"
        />
        <br />
        <br />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder=" Edit Email "
        />
        <br />
        <br />
        <button onClick={updateUserData}> Edit User Data </button>
      </div>
    </div>
  );
};

export default EditData;
