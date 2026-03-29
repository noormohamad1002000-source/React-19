import React, { useState } from "react";
import { useEffect } from "react";

const Counter = ({ count, data }) => {
  const handleCounter = () => {
    console.log("handleCounter called");
  };

  const handleData = () => {
    console.log("handleData called");
  };

  useEffect(() => {
    handleCounter();
  }, [count]);

  useEffect(() => {
    handleData();
  }, [data]);

  return (
    <div>
      <h1>Counter value {count}</h1>
    </div>
  );
};

export default Counter;
