"use client"
import Image from "next/image";
import { useState } from "react";

type Person= {
    nome: String
    sobrenome: String
}

export default function Home() {
    const[pessoa, setpessoa] = useState<Person>({nome: "", sobrenome: ""})

    return(
        <div className="w-screen h-screen flex flex-col flex-1 items-center justify-center bg-black">
            <input
                type="text"
                className="rounded-full  p-3 text-xl text-gray-400 border-2  border-blue-900"
                placeholder="Digite seu Nome"
                value={pessoa.nome}
                onChange={(e) => setpessoa({... pessoa, nome: e.target.value})}
            />    
             <br/>

            <div>
                <input
                type= "text"
                className="rounded-full p-3 text-xl text-gray-400 border-2  border-blue-900"
                placeholder="Digite seu Sobrenome"
                value={pessoa.sobrenome}  
                onChange={(e) => setpessoa({... pessoa, sobrenome: e.target.value})}
            />   
                <br/>
            </div> 
                <br/>
                <div className="pt-6 text-white">Seu nome completo é</div>
                <div className="rounded-full  p-3 text-xl text-gray-400 border-2  border-blue-900"> {pessoa.nome} {pessoa.sobrenome}</div>
            <div></div>
        </div>

    );

}

 

