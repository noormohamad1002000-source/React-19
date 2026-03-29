import React from 'react'
import { useState } from 'react'
import User from './User'

const UseStateToggle = () => {

    const [display, setDisplay] = useState(true)
    return (
        <div>
            <h1>Toggle in React js</h1>

            <button  onClick={()=> setDisplay(display === true?false:true) } > Toggle </button>
            {/* {
                display ? <h1>Sikander</h1>: null
                
            } */}


 {
                display ? <User/>: null
                
            }

        </div>
    )
}

export default UseStateToggle
