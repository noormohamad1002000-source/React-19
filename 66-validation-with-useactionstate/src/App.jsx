import React from "react";
import { useActionState } from "react";

const App = () => {
  const handleLogin = (prev, formData) => {
    //  console.log("Hello");

    let name = formData.get("name");
    let password = formData.get("password");
    let regex = /^[A-Z0-9]+$/i;
    // console.log(name,password);

    if (!name || name.length > 5) {
      return { nameError: "Name can not be empty or Name should not contain more than 5 characters ", name,password };
    } else if (!regex.test(password)) {
      return { passError: "password should contain numbers and alphabet ", name,password };
    } else {
      return { message: "Login sucessfullly" , name,password};
    }
    
    
  };
  
  const [data, action, ispending] = useActionState(handleLogin,null);
  console.log(data);
  return (
    <div>
      <h1> 66-validation-with-UseActionState</h1>
      {data?.message && <span style={{color:"green"}} > {data.message} </span>}
      <form action={action}>
        <label htmlFor="name">Name : </label>
        <input

        defaultValue={data?.name}
          type="text"
          id="name"
          name="name"
          placeholder="Enter your name"
        />

        {
          data?.nameError && <span style={{color:"red"}} > {data?.nameError} </span>
        }
        <br />
        <br />
        <label htmlFor="password">Password : </label>
        <input
                defaultValue={data?.password}

          type="text"
          id="password"
          name="password"
          placeholder="Enter your Password"
        />
        {
          data?.passError && <span style={{color:"red"}} > {data?.passError} </span>
        }
        <br />
        <br />

        <button type="submit"  > {ispending?"Submiting...":"Submit"} </button>
      </form>
    </div>
  );
};

export default App;
