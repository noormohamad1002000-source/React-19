import React from "react";
import Student from "./Student";

const App = () => {
  const collegeData = [
    {
      name: "IET Alwer",
      city: "Alwer",
      website: "www.iet.com",
      student: [
        {
          name: "Anil sidhu",
          age: "29",
          email: "anil@test.com",
        },
        {
          name: "Sikander",
          age: "24",
          email: "Sikander@test.com",
        },
        {
          name: "baji",
          age: "25",
          email: "baji@test.com",
        },
      ],
    },
    {
      name: "Kolkata  university",
      city: "Kolkata",
      website: "www.Kolkata-university.com",
      student: [
        {
          name: "ammi",
          age: "40",
          email: "ammi@test.com",
        },
        {
          name: "abbu",
          age: "48",
          email: "abbu@test.com",
        },
        {
          name: "Gulafsha",
          age: "25",
          email: "Gulafsha@test.com",
        },
      ],
    },
    {
      name: "Sikkim University",
      city: "Sikkim",
      website: "www.Sikkim.com",
      student: [
        {
          name: "arun Kumar",
          age: "29",
          email: "arunkumar@test.com",
        },
        {
          name: "arjun",
          age: "21",
          email: "arjun@test.com",
        },
        {
          name: "Anil sidhu",
          age: "45",
          email: "anil@test.com",
        },
      ],
    },
  ];
  return (
    <div>
      <h1>Nested Looping with components</h1>

      {collegeData.map((data, idx) => {
        // console.log(data)

        return (
          <div
            key={idx}
            style={{
              border: "5px solid red",
              margin: "10px",
              padding: "20px",
              borderRadius: "8px",
            }}
          >
            <h1>College Name: {data.name} </h1>
            <ul>
              <li>
                <h3> City: {data.city}</h3>
              </li>
              <li>
                <h3> website: {data.website}</h3>
              </li>
              <li>
                <Student student = {data.student} />
                </li>
            </ul>
          </div>
        );
      })}
    </div>
  );
};

export default App;
