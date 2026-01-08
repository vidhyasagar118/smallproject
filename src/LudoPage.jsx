import React from "react";
import Ludobtns from "./Ludobtns";

export default function LudoPage() {
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <Ludobtns color="green" name="Green" />
      <Ludobtns color="red" name="Red" />
      <Ludobtns color="yellow" name="Yellow" />
      <Ludobtns color="blue" name="Blue" />
    </div>
  );
}
