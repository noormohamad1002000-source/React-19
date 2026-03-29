import React, { useEffect,useState } from "react";

const App = () => {

  const [userData,setUserData] = useState([])
 

  useEffect(() => {
    getUserData();
  }, []);

  const getUserData = async () => {
    const url = await (await fetch("https://dummyjson.com/users")).json();
    setUserData(url.users)
  };

  console.log(userData)
  
  return <div>
 
  <h1> Fetch API Method  </h1>

<ul className="unlist-head unlist" >
  <li>First Name</li>
  <li>Last Name</li>
  <li>Maiden Name</li>
</ul>

  {
    userData.map((item)=>(
      <ul className="unlist"  >
        <li>{item.firstName}  </li>
        <li>{item.lastName}  </li>
        <li>{item.maidenName?item.maidenName: "-" }  </li>
      </ul>
    ))
  }
  </div>;
};

export default App;
