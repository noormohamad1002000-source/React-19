import React from "react";
import ApiTable from "./ApiTable";
import { Routes, Route, NavLink } from "react-router";
import AddData from "./AddData";
import EditData from "./EditData";

const App = () => {

  
  return (
    <div>
      <ul>
        <li>
          <NavLink to={"/"}> Home </NavLink>
        </li>
        <li>
          <NavLink to={"/add"}> Add user Data </NavLink>
        </li>
        
      </ul>
      <h1> Make Routes and Pages for Add User and User List UI </h1>

      <Routes>
        <Route path="/" element={<ApiTable />} />
        <Route path="/add" element={<AddData />} />
        <Route path="/edit/:id" element={<EditData />} />
      </Routes>
    </div>
  );
};

export default App;
