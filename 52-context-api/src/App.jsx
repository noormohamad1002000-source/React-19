import React, { useState } from "react";
import College from "./components/College";
import { MySubject } from "./SubjectContext";

const App = () => {
  const [subject, setSubject] = useState("");
  return (
    <div style={{ background: "yellow", padding: "10px" }}>
      <MySubject.Provider value={subject}>
        <select onChange={(e) => setSubject(e.target.value)}>
          <option value="Math">Math</option>
          <option value="History">History</option>
          <option value="English">English</option>
          <option value="Biology">Biology</option>
        </select>
        <button onClick={() => setSubject("")}> Clear Subject </button>
        <h1> Context API </h1>
        <College />
      </MySubject.Provider>
    </div>
  );
};

export default App;
