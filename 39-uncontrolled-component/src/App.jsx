import React from "react";
import { useRef } from "react";

const App = () => {
  function submitHandler(e) {
    e.preventDefault();
    const inputName = document.querySelector("#name").value;
    console.log(inputName);

    const inputPass = document.querySelector("#password").value;
    console.log(inputPass);
  }

  const nameRef = useRef(null);
  const passRef = useRef(null);

  function handleRef(e) {
    e.preventDefault();
    console.log(nameRef.current.value);
    console.log(passRef.current.value);
  }

  return (
    <div>
      <form action="" onSubmit={submitHandler}>
        <label htmlFor="name">
          Name :
          <input id="name" type="text" />
        </label>

        <br />
        <br />

        <label htmlFor="passward">
          Passward :
          <input id="password" type="password" autoComplete="new-password" />
        </label>
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>

      <hr />

      <form action="" onSubmit={handleRef}>
        <label htmlFor="nameRef">
          Name :
          <input ref={nameRef} onChange={handleRef} id="nameRef" type="text" />
        </label>

        <br />
        <br />

        <label htmlFor="passwardRef">
          Passward :
          <input
            ref={passRef}
            type="password"
            autoComplete="current-password"
          />
        </label>
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default App;
