'use client';
import { useState, useEffect } from "react";
import { leerFavoritas, guardarFavoritas } from "@/servicios/favoritas";

export default function BotonFavorito ({ obra }) {
    const [esFavorita, setEsFavorita] = useState(false);

    useEffect(() => {
        const lista = leerFavoritas();

        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (lista.some((a) => a.id === obra.id)) setEsFavorita(true);
    }, [obra.id]);

    function alternar () {
        const lista = leerFavoritas();
        const nuevaLista = esFavorita 
            ? lista.filter((l) => l.id !== obra.id) 
            : [...lista, obra];

        guardarFavoritas(nuevaLista);
        setEsFavorita(!esFavorita);
    }

    return (
        <button className="boton-corazon" type="button" onClick={alternar} aria-label={esFavorita ? "Quitar de favoritas" : "Añadir a favoritas"}>{esFavorita ? "♥" : "♡"}</button>
    );
}