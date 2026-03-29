import React from "react";

const Student = ({ student }) => {
  console.log(student);

  return (
    <div>
      <h3>Students</h3>
      {student.map((student) => {
        return (
          <ul>
            <li> <h3>Student Name: {student.name}</h3> </li>
            <li>
              <h3> Student Age: {student.age} </h3>
            </li>
            <li>
              <h3> Student Email: {student.email}</h3>
            </li>

            <br />
            <br />
          </ul>
        );
      })}
    </div>
  );
};

export default Student;
