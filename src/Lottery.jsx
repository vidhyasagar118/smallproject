import React, { useState } from 'react';
import "./Lottery.css"
export default function Lottery() {
  const [lottery, setLotteryNum] = useState("Get a lottery number");
  const [message, setMessage] = useState('Not a winning ticket yet');
  const [isDisabled, setDisabled] = useState(false);


  const generateLotteryNum = () => {
    const num = Math.floor(Math.random() * 900) + 100;
    setLotteryNum(num);

    let sum = 0;
    let temp = num;

    while (temp > 0) {
      sum += temp % 10;
      temp = Math.floor(temp / 10);
    }

    if (sum === 15) {
      setMessage('🎉 You win the lottery!');
      setDisabled(true);
    } else {
      setMessage('😢 Better luck next time!');
    }
  };

  return (
    <>
      <div className="LOTcontainer">
        <h1>Lottery Game</h1>
        <p> (you win when  sum of three digit is =15)</p>
        <button disabled={isDisabled} onClick={generateLotteryNum}>
          Click to purchase a lottery ticket 
        </button>
        <span> {lottery} </span>
        <div>{message}</div>
      </div>

      {isDisabled && (
        <div className="giftcontainer">
          🎉🎉🎉🎉🎉 CONGRATULATIONS YOU WON THE GAME 🎉🎉🎉🎉🎉
        </div>
      )}
    </>
  );
}
