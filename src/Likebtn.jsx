import React, { useState } from 'react';

export default function Likebtn(props) {
  const redHeart = "https://cdn-icons-png.flaticon.com/512/833/833472.png";
  const whiteHeart = "https://media.gettyimages.com/id/1370271498/vector/heart-icon-with-long-shadow-on-blank-background-flat-design.jpg?s=612x612&w=0&k=20&c=pWQALW_sylsitjDy29pR1wNRjvYEWf_ucZq3owFs_W8=";

  const [heart, setHeart] = useState(redHeart);

  const changeHeart = () => {
    if(heart==redHeart){
    setHeart(whiteHeart);
    }
    else{
        setHeart(redHeart);
    }
  };

  return (
    <div className="container">
      <h1>{props.h}</h1>
      <p>{props.desc}</p>
      <img 
        onClick={changeHeart} 
        src={heart} 
        alt="heart icon" 
        style={{ width: "100px", cursor: "pointer" }}
      />
    </div>
  );
}
