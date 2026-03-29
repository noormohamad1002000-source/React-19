import React, { useTransition } from 'react'

const App = () => {

  const [isPending,setTrasition] =useTransition()
  console.log(isPending);

function handlebtn() {
  setTrasition(async()=>{


    
    await new Promise(res=>setTimeout(res,1000)    )
  })

}

  return (
    <div>
      <button disabled={isPending}  onClick={handlebtn} > {isPending?"geting data...": "get data"} </button>
    </div>
  )
}

export default App
