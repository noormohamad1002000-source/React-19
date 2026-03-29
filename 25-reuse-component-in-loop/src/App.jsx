import React from 'react'
import User from './User';

const App = () => {

  const people = [
    { name: "Liam Anderson", age: 28, email: "liam.a@example.com", id: 1 },
    { name: "Sophia Chen", age: 34, email: "sophia.chen@webmail.com", id: 2 },
    { name: "Marcus Wright", age: 41, email: "mwright84@provider.net", id: 3 },
    { name: "Isabella Rossi", age: 22, email: "isabella.r@service.org", id: 4 },
    { name: "Julian Smyth", age: 53, email: "jsmyth@company.io", id: 5 },
    { name: "Elena Gilbert", age: 29, email: "elena.g@outlook.com", id: 6 },
    { name: "Omar Hassan", age: 37, email: "omar.hassan@global.com", id: 7 },
    { name: "Chloe Bennett", age: 25, email: "cbennett@protonmail.com", id: 8 },
    { name: "Noah Miller", age: 45, email: "noah.miller@tech.edu", id: 9 },
    { name: "Aria Montgomery", age: 31, email: "aria.m@studio.com", id: 10 }
  ];

  return (
    <div>
      {people.map((useData)=>(
       <div key={useData.id} >
         <User peopleData={useData} />
       </div>
        
      ))}
    </div>
  )
}

export default App
