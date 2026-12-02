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
        <section>
            <h2>Exposiciones</h2>
            <Link href={`/reservas?exposicion=${actual.slug}`}>
                <img src={actual.imagen} alt={actual.titulo} />
                <h3>{actual.titulo}</h3>
                <p>{actual.descripcion}</p>
            </Link>
            <button onClick={anterior}>←</button>
            <button onClick={siguiente}>→</button>
        </section>
    );
}