import React from "react";
import { Link, useParams } from "react-router";

const UserDetails = () => {
  const paramsData = useParams();

  console.log(paramsData);

  return (
    <div>
      <h1> Users Details Page </h1>
      <h1> User Id is : {paramsData.id} </h1>
      
      
     
      
        
      <h4>  <Link to="/users">Back </Link>
      </h4>
    </div>
  );
};

export default UserDetails;
