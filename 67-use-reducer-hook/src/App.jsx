import React, { useReducer } from 'react';

const initialState = {
  name: "",
  password: "",
  email: "",
  city: "",
  address: ""
}

const reducer = (state, action) => {
  // 'data' ki jagah 'state' word use karna standard practice hai
  return { ...state, [action.type]: action.val };
}

const App = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Form submit handle karne ke liye naya function
  const handleSubmit = (e) => {
    e.preventDefault(); // Ye page ko refresh hone se rokta hai
    console.log("Form Submitted Data:", state);
  }

  return (
    <div>
      {/* Inputs aur button ko <form> tag ke andar wrap kiya */}
      <form onSubmit={handleSubmit}>
        
        <label htmlFor="name">Name : </label>
        {/* 'defaultValue' ko hata kar 'value' lagaya */}
        <input 
          value={state.name} 
          onChange={(e) => dispatch({ val: e.target.value, type: "name" })}  
          type="text" 
          id='name' 
        /> <br /><br />
        
        <label htmlFor="password">Password : </label>
        <input 
          value={state.password} 
          onChange={(e) => dispatch({ val: e.target.value, type: "password" })}   
          type="password" /* type="text" ki jagah "password" better hai */
          id='password' 
        /> <br /><br />
        
        <label htmlFor="email">Email : </label>
        <input 
          value={state.email} 
          onChange={(e) => dispatch({ val: e.target.value, type: "email" })}   
          type="email" /* type="text" ki jagah "email" */
          id='email' 
        /> <br /><br />
        
        <label htmlFor="city">City : </label>
        <input 
          value={state.city} 
          onChange={(e) => dispatch({ val: e.target.value, type: "city" })}   
          type="text" 
          id='city' 
        /> <br /><br />
        
        <label htmlFor="address">Address : </label>
        <input 
          value={state.address} 
          onChange={(e) => dispatch({ val: e.target.value, type: "address" })}   
          type="text" 
          id='address' 
        /> <br /><br />

        {/* Form tag ke andar hone se submit type apne aap kaam karega */}
        <button type="submit">Add Details</button>
      
      </form>

      <hr />

      <ul>
        <li> Name : {state.name} </li>
        <li> Password : {state.password} </li>
        <li> Email: {state.email} </li>
        <li> City : {state.city} </li>
        <li> Address :{state.address} </li>
      </ul>
      
    </div>
  )
}

export default App;