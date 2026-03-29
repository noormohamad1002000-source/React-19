import React, { useActionState } from "react";

const App = () => {
  const formAction = async (prev, getData) => {
    await new Promise((res) => setTimeout(res, 500));

    const name = getData.get("name");
    const password = getData.get("password");
    
    if (name.length < 3) {
      return {
        error: "name ki length 2 se zayada joni chahiye",
        username: name,
        userpassword: password,
      };
    }
    if (password.length > 6) {
      return {
        error: "password ki length 6 se kam ka hona chahiye",
        username: name,
        userpassword: password,
      };
    } else {
      return {
        message: "Form successfully Submit ho gaya",
        username: name,
        userpassword: password,
      };
    }
  };

  const [state, action, isPending] = useActionState(formAction, null);

  console.log(state);
  
  return (
    <div>
      <form action={action}>
        <input type="text" name="name" defaultValue={state?.username} placeholder="Enter Name" />
        <br />
        <br />
        <input type="password" name="password" defaultValue={state?.userpassword} placeholder="Enter Password" />
        <br />
        <br />

        <button type="submit" disabled = {isPending} > {isPending? "Submiting Data...":"Submit"} </button>
      </form>
      
      {state?.error && (
          <p style={{ color: "red", fontWeight: "bold" }}>
            {state.error}
          </p>
        )}

        {state?.message && (
          <p style={{ color: "green", fontWeight: "bold" }}>
            {state.message}
          </p>
        )}

<p> <strong>Name : </strong> {state?.username} </p>
<p> <strong>Password : </strong> {state?.userpassword} </p>
    </div>
  );
};

export default App;
