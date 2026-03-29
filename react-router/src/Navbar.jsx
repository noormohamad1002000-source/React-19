import React from "react";
import { NavLink, Outlet } from "react-router";
import "./navbar.css";

const Navbar = () => {
  return (
    <div>
      <div className="mainNavbar">
        <h1> Logo </h1>

        <ul className="list">
          <li>
            <NavLink className={ ({isActive})=>  isActive?"custom-active  deco": "deco" 
            } to="/">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink className="deco" to="/in/user/about">
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/in/user/login" className="deco">
              Login
            </NavLink>
          </li>
          <li>
            <NavLink to="/college" className="deco">
              College
            </NavLink>
          </li>
          <li>
            <NavLink className="deco" to="/users">
              Users
            </NavLink>
          </li>

           <li>
            <NavLink className="deco" to="/users/list">
              List
            </NavLink>
          </li>
        </ul>
      </div>
      <Outlet />
    </div>
  );
};

export default Navbar;
