import React, { lazy, Suspense, useState } from "react";
// import UserInfo from "./UserInfo";
const User = lazy(() => import("./UserInfo"));
const App = () => {
  const [load, setload] = useState(false)
  return (
    <div>
      <h1> Lazy Loading... </h1>
      <button onClick={()=>setload(true)}> Show data </button>
      {
        load? 
      <Suspense fallback={ <h1>Data Loading... </h1> } >
        <User/> 
      </Suspense>  
        :null
      }
 {/* {
        load? 
        <UserInfo/> 
     
        :null
      } */}
    </div>
  );
};

export default App;
