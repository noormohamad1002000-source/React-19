import React, { useState } from "react";

const App = () => {
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState("");

  const tUser = users.length;
  const last =  users[users.length -1]
  const unique = [...new Set(users)].length

  return (
    <div>
      <h4> Total User : {tUser} </h4>
      <h4> Last User : {last} </h4>
      <h4> Unique User : {unique} </h4>
      <input
        type="text"
        onChange={(e) => {
          console.log(e.target.value);

          setUser(e.target.value);
        }}
        placeholder="Name"
      />
      <button
        onClick={() => {
          setUsers([...users, user]);
        }}
      >
        
        Add User

        
      </button>

      {users.map((item,idx ) => {
        return <h4 key={idx} > {item} </h4>;
      })}
    </div>
  );
};

export default App;
