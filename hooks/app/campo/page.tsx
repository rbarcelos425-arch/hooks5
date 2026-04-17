"use client"
import Image from "next/image";
import { useState } from "react";

export default function Home() {
    const[nome, setNameInput] = useState("");

    return(
        <div className="w-screen h-screen flex flex-col flex-1 items-center justify-center bg-black">
            <input
            type= "text"
            className="rounded 3xl border-blue-800 p-3 text-xl text-gray-400 "
            placeholder="Digite seu nome"
            value={nome}
            onChange={(e) => setNameInput(e.target.value)}
            />    
            <br/>
            <div className="pt-6 text-white">Seu nome é</div>
            <div> {nome} </div>
            <div></div>
        </div>

    );

}

 

