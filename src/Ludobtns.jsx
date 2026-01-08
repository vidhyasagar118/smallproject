import React, { useState } from "react";
import "./Ludobtns.css";

export default function Ludobtns(props) {
  const [moves, setMoves] = useState({
    green: 0,
    red: 0,
    yellow: 0,
    blue: 0,
  });

  const updateMove = (color) => {
    setMoves((prev) => ({
      ...prev,
      [color]: prev[color] + 1,
    }));
  };

  return (
    <div className="container">
      <button 
        onClick={() => updateMove(props.color)}
        style={{ backgroundColor: props.color }}
      >
        {props.name}
      </button>
      <p>
        move {props.color} = {moves[props.color]}
      </p>
    </div>
  );
}
