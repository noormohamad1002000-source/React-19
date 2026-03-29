import React, { useState } from "react";

const Backup = () => {
  const [data, setData] = useState(["Sikander", "Baji", "Ammi", "Abbu","Aam insaan"]);
  return (
    <div>
      <input
        type="text"
        placeholder="update name 3 idx"
        onChange={(e) => {
          const value = e.target.value;
          // const newData = [...data];
          // newData[newData.length-1] = value;
          // setData(newData);
          // console.log(newData);

          //Another way
          
          data[data.length-1] = value
          console.log(data);
          setData([...data])
        }}
      />

      {data.map((item, idx) => (
        <div key={idx}>
          <h3> {item} </h3>
        </div>
      ))}
    </div>
  );
};

export default Backup;
