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
            <div>
                <h2>Exposiciones</h2>
                <div className="tarjeta relative">
                    <Link className="block" href={`/exposiciones/${actual.slug}`}>
                        <img className="w-full h-[50vh] object-cover" src={actual.imagen} alt={actual.titulo} />
                    </Link>

                    <button type="button" className="boton-circulo absolute top-1/2 -translate-y-1/2 left-3" aria-label="Exposición anterior" onClick={anterior}>←</button>
                    <button type="button" className="boton-circulo absolute top-1/2 -translate-y-1/2 right-3" aria-label="Exposición siguiente" onClick={siguiente}>→</button>   
                </div>
                <div className="p-4 flex items-start justify-between gap-4 relative">
                    <Link className="block" href={`/exposiciones/${actual.slug}`}>
                        <h3>{actual.titulo}</h3>
                    </Link>

                    <Link className="enlace text-sm shrink-0" href={`/reservas?exposicion=${actual.slug}`}>
                        Reservar visita
                    </Link>
                </div>
                <p className="text-sm text-suave">{actual.descripcion}</p>

            </div>
        </section>
    );
}