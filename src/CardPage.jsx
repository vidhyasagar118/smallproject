import React from "react";
import Card from "./Card";
export default function CardPage() {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
      <Card
        h="Smart Phone"
        src="https://ss7.vzw.com/is/image/VerizonWireless/samsung-eureka-e3-titaniumgray?wid=400&hei=400&fmt=webp-alpha"
        point1="6GB RAM"
        point2="128GB Storage"
        oldprice="₹20000"
        newprice="₹15000"
      />
    </div>
  );
}
