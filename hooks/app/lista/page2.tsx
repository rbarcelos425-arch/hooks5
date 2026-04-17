"use client"

import { useState } from "react";

export type TodoItem = {
    label: string
    checked: boolean
}

export default function Home() {
    const[lista, setLista] = useState<TodoItem[]>([
        {label: "fazer dever de casa", checked: false },
        {label: "comprar um caderno", checked: false },
        
    ]);

    
}