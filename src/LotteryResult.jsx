import React from 'react';

export default function LotteryResult({ number, message }) {
  return (
    <div style={{ marginTop: "10px" }}>
      <h2>🎟️ Lottery Number: {number}</h2>
      <p>{message}</p>
    </div>
  );
}
