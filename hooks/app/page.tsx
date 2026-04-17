"use client"
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);
  const [buttonState, setButtonState] = useState(false);


  const handleClickButton = () => {
    setCount(count + 1)
  }

  const handleClickButtonS = () => {
    setCount(count - 1) 
  }

  return (
    <div className="w-screen h-screen flex flex-col flex-1 items-center justify-center">
      <div className="text-5xl mb-12">{count}</div>
      <div>
        <button onClick={handleClickButton} className="bg-zinc-500 p-3 rounded-4xl">
          +1
        </button>

        <button onClick={handleClickButtonS} className=" bg-zinc-500 p-3 rounded-4xl" disabled = {count<=0}>
          -1
        </button>
      </div>

     </div>

  );
}
