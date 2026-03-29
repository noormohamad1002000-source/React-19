import React, { useEffect, useState } from 'react'

const Counter = ({count,data}) => {
    // console.log(data);

    useEffect(() => {
    console.log("mounting pharse only");
    
    }, [])

    useEffect(() => {
    console.log("update pharse only");
    
    }, [count])
    
     useEffect(() => {
     
       return () => {
         console.log("unmounted pharse only");
         
       }
     }, [])
     
  return (
    <div>
      <h1>counter current value {count} </h1>
      <h1>data current value {data} </h1>
    </div>
  )
}

export default Counter
