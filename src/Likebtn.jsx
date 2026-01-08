import React, { useState } from "react";
import "./Likebtn.css";

export default function Likebtn(props) {
  const redHeart = "https://cdn-icons-png.flaticon.com/512/833/833472.png";
  const whiteHeart = "https://media.gettyimages.com/id/1370271498/vector/heart-icon-with-long-shadow-on-blank-background-flat-design.jpg?s=612x612&w=0&k=20&c=pWQALW_sylsitjDy29pR1wNRjvYEWf_ucZq3owFs_W8=";

  const [heart, setHeart] = useState(redHeart);

  const toggleHeart = () => {
    setHeart((prev) => (prev === redHeart ? whiteHeart : redHeart));
  };

  return (
    <div className="like-container">
      <h1>{props.h || "Like Button"}</h1>
      <p>{props.desc || "Click on the heart to like/unlike"}</p>
      <img
        onClick={toggleHeart}
        src={heart}
        alt="heart icon"
        className="heart-icon"
      />
    </div>
  );
}
