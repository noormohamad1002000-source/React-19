import React from "react";
import { Link } from "react-router";

const UsersList = () => {
  const userData = [
    { id: 1, name: "Baji" },
    { id: 2, name: "Ammi" },
    { id: 3, name: "Abbu" },
    { id: 4, name: "Sikander" },
    { id: 5, name: "Noor Mohamad" },
    { id: 6, name: "Krish" },
    { id: 7, name: "iron-man" },
    { id: 8, name: "Batman" },
  ];
 

  return (
    <div>
        <h1>User List Page</h1>
      {userData.map((item) => (
          <div key={item.id}>
          <h4>
            <Link to={`/users/${item.id}` }> {item.name} </Link>
          </h4>
        </div>
      ))}

<h1> User List Page with Name in URL </h1>

       {userData.map((item) => (
          <div key={item.id}>
          <h4>
            <Link to={`/users/${item.id}/${item.name}` }> {item.name} </Link>
          </h4>
        </div>
      ))}
    </div>
  );
};

export default UsersList;
