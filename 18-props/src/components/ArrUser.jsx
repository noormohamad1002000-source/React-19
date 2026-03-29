import React from 'react'

const ArrUser = ({arrData}) => {
    console.log(arrData);
    
  return (<div>
{arrData.map( 
    (props,idx ) =>(
        
        <div key={idx} >
{/* {           console.log(props)} */}
        <hr />
         <h1>Name: {props.name} </h1>
        <h1> Age : {props.age } </h1>
        <h1> Email : {props.email} </h1>

        
       </div>
        
    ) 
        
    
)}
 
    </div>
  )
}

export default ArrUser
