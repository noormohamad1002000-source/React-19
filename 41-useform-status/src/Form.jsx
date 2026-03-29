import React from 'react'
import {useFormStatus} from 'react-dom'

const Form = () => {




const {pending} = useFormStatus()
console.log(pending);



  return (
    <div>
       
         Name:  <input type="text" />
         <br /><br />
         Password :<input type="password" name="" id="" />
         <br /><br />

         <button type="submit" disabled= {pending} > {pending?"Submiting...":"submit"} </button>
    </div>
  )
}

export default Form
