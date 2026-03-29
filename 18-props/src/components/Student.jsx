import React from 'react'

const Student = ( {student, setStudent } ) => {



    function btn(  ) {
        setStudent(!student)

        
    }
  return (
    <div>
      <button onClick={btn} >Click me</button>
      { student &&   <h1> Student Name : Bhasker </h1> }



    </div>
  )
}

export default Student