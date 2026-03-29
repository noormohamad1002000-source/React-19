import React, { useState } from "react";

const App = () => {
  const [users, setUsers] = useState(["Baji", "Ammi", "Abbu", "Aam insaan"]);
  
  const [usersData, setUsersData] = useState([
{name :"Abba",age : 49},    
{name :"Ammi",age : 45},
{name :"Baji",age : 26},   
{name :"Sikander",age : 25}    
  ]);

  return (
    <div>
      <input
        type="text"
        placeholder="Enter Name"
        onChange={(e) => {
          const value = e.target.value;
          console.log(value);
          users[users.length-1] =value
          setUsers([...users]);
        }}
      />

      {users.map((item, idx) => (
        <h1 key={idx}> {item} </h1>
      ))}

      <hr />

       <input
       
        type="number"
        placeholder="Update Age"
        onChange={(e) => {
          const value = e.target.value;
          console.log(value);

          usersData[usersData.length-1].age =value
          setUsersData([...usersData]);
        }}
      />

      {usersData.map((item, idx) => (
        <h1 key={idx}> {item.name}, {item.age} </h1>
      ))}


    </div>
    
  );
};

export default App;
