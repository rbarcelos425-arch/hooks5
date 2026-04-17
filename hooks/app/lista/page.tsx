"use client"
import { useState } from "react";
import { TodoItem } from "./page2";

export default function Home() {
  const [tarefa, setTarefa] = useState<TodoItem[]>([]);
  const [inputValue, setInputValue] = useState("");

  const toggleCheck = (index: number) => {
    const novaLista = [...tarefa];
    novaLista[index].checked = !novaLista[index].checked;
    setTarefa(novaLista);
  };

  const handleAddTask = () => {
    if (inputValue.trim() === "") return;
    const novaTarefa: TodoItem = {
      label: inputValue,
      checked: false
    };
    setTarefa([...tarefa, novaTarefa]);
    setInputValue("");
  };

  const deleteItem = (index: number) => {
    setTarefa(tarefa.filter((_, i) => i !== index));
  };

  return (
    <div className="w-screen h-screen flex flex-col text-4xl items-center justify-center bg-black text-white p-4">
      <h1 className="mb-5">Lista de Tarefas</h1>

      {/* 1. CONTAINER DO INPUT (FECHANDO CORRETAMENTE) */}
      <div className="rounded-full p-3 text-xl flex items-center text-gray-400 border-2 border-gray-700 bg-gray-700">
        <input
          type="text"
          className="rounded-full p-3 text-xl text-gray-300 border-2 border-gray-800 bg-gray-800 outline-none"
          placeholder="🔍 O que deseja Fazer?"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyUp={(e) => e.key === 'Enter' && handleAddTask()}
        />
        <button className="text-white m-2 font-bold" onClick={handleAddTask}>
          Adicionar
        </button>
      </div> {/* <-- DIV DO INPUT FECHA AQUI */}

      {/* 2. CONTAINER DA LISTA (FORA DA DIV DO INPUT) */}
      {tarefa.length > 0 && (
        <div className="rounded-xl p-3 text-xl border-2 border-gray-500 bg-gray-800 text-white mt-5 min-w-[400px]">
          <ul className="list-none space-y-4">
            {tarefa.map((item, index) => (
              <li key={index} className="flex items-center justify-between border-b border-gray-700 pb-2 last:border-0">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => toggleCheck(index)}
                    className="w-5 h-5 cursor-pointer"
                  />
                  <span className={item.checked ? "line-through text-gray-500" : ""}>
                    {item.label}
                  </span>
                </div>
                <button
                  className="ml-4 hover:bg-red-600 bg-red-500 text-white rounded-md text-sm px-2 py-1 transition-colors"
                  onClick={() => deleteItem(index)}
                >
                  Deletar
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}