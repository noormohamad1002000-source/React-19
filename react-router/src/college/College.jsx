import React from "react";
import "./college.css";
import { Link, NavLink, Outlet } from "react-router";

const College = () => {
  return (
    <div className="main">
      <NavLink to="/" > Go Back to Home  </NavLink>
      <h1> College Details </h1>
        <div className="nav">
          <NavLink to="">Students</NavLink>
          <NavLink to="department">Department</NavLink>
          <NavLink to="details">Details</NavLink>
      </div>
      <Outlet />
    </div>
  );
};

export default College;
