"use client"
import { useState } from "react";

export default function Area() {
  const[shadow,setShadow]  = useState(false);

  const handleClickButton = () =>{
    setShadow(!shadow);
  };

  return(
    <div className="w-screen h-screen flex flex-col flex-1 items-center justify-center dark text-white bg-black">
      {shadow &&(
        <div className="bg-green-800 p-50 tounded-md m-12">Área secreta</div>
      )}

      <button onClick={handleClickButton} className="bg-blue-800 p-3">
        {shadow ? "Ocultar" : "Mostrar"}
      </button>
    </div>
  );
}
