import React from "react";
import { Routes, Route, Link, Navigate } from "react-router";
import Home from "./Home";
import About from "./About";
import Login from "./Login";
import Navbar from "./Navbar";
import Page404 from "./Page404";
import College from "./college/College";
import Students from "./college/Students";
import Department from "./college/Department";
import Details from "./college/Details";
import UsersList from "./college/UsersList";
import UserDetails from "./college/UserDetails";

const App = () => {
  return (
    <div>
      <Routes>
        <Route element={<Navbar />}>
          <Route path="/" element={<Home />} />
          <Route path="/users/list?" element={ <UsersList/> } />
          <Route path="/users/:id/:name?"  element={ <UserDetails/> } /> 

          <Route path="in">
            <Route path="/in/user">
              <Route path="/in/user/about" element={<About />} />
              <Route path="/in/user/login" element={<Login />} />
            </Route>
          </Route>

          <Route path="/*" element={ <Page404/>} />
          <Route path="about/*" element={<h2>Contact us Page </h2>} />
          {/* <Route path="/*" element={<Navigate to="/login" />} /> */}
        </Route>

        <Route path="College" element={<College />}>
          <Route path="" index element={<Students />} />
          <Route path="department" element={<Department />} />
          <Route path="details" element={<Details />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
