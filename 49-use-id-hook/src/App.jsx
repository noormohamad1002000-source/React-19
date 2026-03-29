import React, { useId } from "react";

const App = () => {
  const myUniqueId = useId();

  return (
    <div>
      <label htmlFor={myUniqueId + "name"}>Name: </label>
      <input
        id={myUniqueId + "name"}
        type="text"
        placeholder="Enter your Name"
      />
      <br />
      <br />
      <label htmlFor={myUniqueId + "password"}>Password: </label>
      <input
        id={myUniqueId + "password"}
        type="text"
        placeholder="Enter your Name"
      />
    </div>
  );
};

export default App;
