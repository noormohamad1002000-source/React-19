import React, { useState } from "react";

const App = () => {
  const [cardStyle, setCardStyle] = useState({
    width: "200px",
    boxShadow: "2px 2px 12px gray",
    display: "flex",
    flexDirection: "column",
    textAlign: "center",
  });

  function updateTheme(color, bgcolor) {
    setCardStyle({ ...cardStyle, backgroundColor: bgcolor, color: color });
  }

  const [grid, setGrid] = useState(true)
  return (
    <div>
      <h1> inline style and style as obj</h1>

      <button
        onClick={() => {
          updateTheme("green", "gray");
        }}
      >
        gray theme
      </button>

      <button
        onClick={() => {
          updateTheme("black", "white");
        }}
      >
        default theme
      </button>

      <button onClick={()=> setGrid(!grid)}>toggle grid</button>

      <div style={{ display:grid?"flex":"block" ,flexWrap:"wrap",gap:"20px" }} >
        <div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div>
        <div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div><div style={cardStyle}>
          <img
            height={"250px"}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk_SjDZkaRQrODdHcWC-ylY86ID1-4JsbBfQ&s"
            alt="Contact"
          />

          <h1>Name : Sikander </h1>
          <h1>Designation : Frontend Dev </h1>
        </div>
      </div>
    </div>
  );
};

export default App;
