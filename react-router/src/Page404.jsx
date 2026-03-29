import React from 'react'
import {  Link } from "react-router";

const Page404 = () => {
  return (
    <div style={{display:"flex",flexDirection:"column", textAlign:"center"}} >
      <h1> 404 Page Not Found </h1> 
      <Link to= "/"   > <h1>Return to Home Page </h1></Link>

      <img style={{height:"80vh"}} src="https://cdn.svgator.com/images/2024/04/animated-cockatoo-error-page.gif" alt="Page Not Found" />
    </div>
  )
}

export default Page404
