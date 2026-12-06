'use client';
import { useState } from "react";
import Link from "next/link";
import exposiciones from "@/datos/exposiciones";

export default function CarruselExposiciones(){
    const [indice, setIndice] = useState(0);
    const actual = exposiciones[indice];

    function siguiente(){
        setIndice((indice + 1) % exposiciones.length);
    }
    function anterior(){
        setIndice((indice - 1 + exposiciones.length) % exposiciones.length);
    }

    return (
        <section className="seccion">
            <h2>Exposiciones</h2>
            <Link className="tarjeta block" href={`/reservas?exposicion=${actual.slug}`}>
                <img className="w-full aspect-video object-cover" src={actual.imagen} alt={actual.titulo} />
                <div className="p-6">
                    <h3>{actual.titulo}</h3>
                    <p className="text-suave">{actual.descripcion}</p>
                </div>
            </Link>
            <div className="flex justify-center gap-4 mt-4">
                <button className="boton" aria-label="Exposición anterior" onClick={anterior}>←</button>
                <button className="boton"aria-label="Exposición siguiente" onClick={siguiente}>→</button>
            </div>
        </section>
    );
}