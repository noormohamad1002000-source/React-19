import React from 'react'

const Wrapper = ({children,color = "purple" }) => {
    
    console.log(children);
    
  return (
    <div style={ {color:color, border: " 2px solid red",margin: "10px" ,width : "300px" } } >
        {children}
    </div>
  )
}

export default Wrapper
