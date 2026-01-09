import React from "react";
import Ludobtns from "./Ludobtns";
import "./Ludopage.css"
export default function LudoPage() {
  return (
    <div className="Ludopage">
      <Ludobtns color="green" name="Green" />
      <Ludobtns color="red" name="Red" />
      <Ludobtns color="yellow" name="Yellow" />
      <Ludobtns color="blue" name="Blue" />
    </div>
  );
}
