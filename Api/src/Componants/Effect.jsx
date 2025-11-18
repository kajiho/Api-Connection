import React, { useEffect, useState } from "react";

const Effect = () => {
  const [num, setNum] = useState(0);
  const [num2, setNum2] = useState(10);
  useEffect(() => {
    console.log("Heloo");
  }, [num]);

  return (
    <div className="justify-center items-center mx-40">
      <h1 className="text-2xl">{num}</h1>
      <h1 className="text-3xl">{num2}</h1>
      <div className="flex gap-2">
        <button
          className="bg-green-500 px-4 py-2"
          onClick={() => setNum(num + 1)}
        >
          click1
        </button>
        <button
          className="bg-green-500 px-4 py-2"
          onClick={() => setNum2(num2 + 5)}
        >
          click2
        </button>
      </div>
    </div>
  );
};
export default Effect;