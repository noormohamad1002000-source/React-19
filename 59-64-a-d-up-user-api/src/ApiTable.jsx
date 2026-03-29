import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router";

const ApiTable = () => {
  const [userData, setUserData] = useState([]);
  const [isloading, setIsLoading] = useState(true);


  useEffect(() => {
    getUserData();
    setIsLoading(false);
  }, []);

  const url = "http://localhost:3000/users";

  const getUserData = async () => {
    let response = await fetch(url);
    response = await response.json();
    setUserData(response);
  };

  const deleteUser = async (id) => {
    let response = await fetch(url + "/" + id, {
      method: "Delete",
    });
    // response = await response.json();
    if (response) {
      alert("record deleted");
          getUserData();

    }
  };

 

  return (
    <div>
      <ul className="list-head list ">
        <li>Name</li>
        <li>Age</li>
        <li>Email</li>
        <li>Action</li>
      </ul>
      {isloading ? (
        <h1>Data Loading... </h1>
      ) : (
        userData.map((item) => (
          <ul key={item.id} className="list">
            <li> {item.name} </li>
            <li> {item.age} </li>
            <li> {item.email} </li>
            <li>
              <button onClick={() => deleteUser(item.id)}> Delete </button>
              <button > <NavLink to={"/edit/"+item.id} >Edit </NavLink>  </button>
              
              
              
            </li>
          </ul>
        ))
      )}
    </div>
  );
};

export default ApiTable;
