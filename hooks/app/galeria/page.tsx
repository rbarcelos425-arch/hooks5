"use client"
import { useState } from "react"; // 1. Importe o useState
import { photoList } from "../data/photoList";

export default function Home() {
    // 2. Criamos um estado para guardar a foto selecionada
    const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

    return (
        <div className="flex flex-col min-h-screen items-center bg-black p-8">
            <h1 className="text-4xl text-white mb-8">Galeria</h1>

            <section className="container max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {photoList.map((photo) => (
                    <div 
                        key={photo.id} 
                        // 3. Ao clicar, o estado recebe a URL da foto
                        onClick={() => setSelectedPhoto(`/fotos/${photo.url}`)}
                        className="cursor-pointer relative aspect-square overflow-hidden rounded-lg bg-zinc-900  houver:opacity-60"
                    >
                        <img
                            src={`/fotos/${photo.url}`}
                            alt={`Foto ${photo.id}`}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                ))}
            </section>

            {/* 4. O Modal: Só aparece se tiver uma foto selecionada */}
            {selectedPhoto && (
                <div 
                    className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4 cursor-zoom-out"
                    onClick={() => setSelectedPhoto(null)} // Fecha ao clicar fora
                >
                    <div className="relative max-w-4xl max-h-[90vh]">
                        <img 
                            src={selectedPhoto} 
                            className="max-w-full max-h-[90vh] rounded-md shadow-2xl border border-white/10"
                            alt="Foto ampliada"
                        />
                        <button 
                            className="absolute top-[-40px] right-0 text-red-500 text-xl font-bold hover:text-gray-300"
                            onClick={() => setSelectedPhoto(null)}
                        >
                            FECHAR [X]
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}