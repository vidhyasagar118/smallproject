import React, { useState } from 'react';

export default function Card(props) {
  const [backColor, setBackColor] = useState("aqua");

  const mystyle = {
    color: "black",
    backgroundColor: backColor,
    border: "2px solid black",
    marginLeft: "5px",
    padding: "10px",
    borderRadius: "8px"
  };

  const mystyle2 = {
    backgroundColor: "yellow",
    color: "black",
    padding: "5px",
    borderRadius: "5px"
  };

  return (
    <div className="mb-3" style={mystyle}>
      <div className="container">
        <h5 className="mb-3">{props.h}</h5>
        <img
          src={props.src}
          alt="error img"
          style={{ width: "250px", height: "300px" }}
        />
        <ul>
          <li>{props.point1}</li>
          <li>{props.point2}</li>
        </ul>
      </div>

      <div style={mystyle2}>
        <p>
          <b style={{ textDecoration: "line-through" }}>{props.oldprice}</b> {props.newprice}
        </p>
      </div>

      {/* Button to change background color */}
      <button onClick={() => setBackColor("lightgreen")}>
        Change Background
      </button>
    </div>
  );
}
