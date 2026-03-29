// before react 19

// import React from 'react'
// import { forwardRef } from 'react'

// const UserInput = (props,ref) => {
//     // console.log(ref);
    
//   return (
//     <div>
//       <input type="text" ref={ref} />
//     </div>
//   )
// }

// export default forwardRef(UserInput)


// in react 19 
import React from 'react'

const UserInput = (props) => {
  return (
    <div>
      <input type="text" ref={props.ref}  />
    </div>
  )
}

export default UserInput

