import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="homediv">
      <button className="homebtns " onClick={() => navigate("/Lottery")}>Lottery</button>
      <button className="homebtns " onClick={() => navigate("/TodoList")}>Todo List</button>
       <button className="homebtns " ><a href="https://calculator-mocha-rho.vercel.app/">calculator</a></button>
      <button className="homebtns " onClick={() => navigate("/Ludobtns")}>Ludo</button>
      <button className="homebtns " onClick={() => navigate("/Card")}>Card</button>
      <button className="homebtns " onClick={() => navigate("/Likebtn")}>Like Button</button>
    </div>
  );
};

export default Home;
