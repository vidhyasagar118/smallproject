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
      <h5>{props.h}</h5>

      <img
        src={props.src}
        alt="error"
        style={{ width: "250px", height: "300px" }}
      />

      <ul>
        <li>{props.point1}</li>
        <li>{props.point2}</li>
      </ul>

      <div style={mystyle2}>
        <b style={{ textDecoration: "line-through" }}>{props.oldprice}</b>
        &nbsp;{props.newprice}
      </div>

      <button onClick={() => setBackColor("lightgreen")}>
        Change Background
      </button>
    </div>
  );
}
