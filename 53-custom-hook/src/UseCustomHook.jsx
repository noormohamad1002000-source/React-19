import React, { useState } from 'react'

const UseCustomHook = (defaultval) => {

  const [value, setValue] = useState(defaultval)

  function toggle(val) {
    if(typeof val !== 'boolean'){
      console.log("if");
      
      setValue(!value)
    }else{
      console.log("else");
      setValue(val)
    }
  }
  return [value,toggle]
}

export default UseCustomHook
