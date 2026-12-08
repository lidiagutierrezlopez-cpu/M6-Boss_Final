'use client';
import { useEffect, useState } from "react";
import Link from "next/link";
import { leerFavoritas } from "@/servicios/favoritas";
import TarjetaObra from "@/componentes/TarjetaObra";

export default function ListaFavoritas (){
    const [favoritas, setFavoritas] = useState(null);

    useEffect(() => {
        const lista = leerFavoritas();

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setFavoritas(lista);
    }, []);

    if (favoritas === null) return null;

    if (favoritas.length === 0) {
        return (
            <div>
                <p className="text-suave mb-4">No tienes favoritas</p>
                <Link className="boton" href="/coleccion">Volver</Link>
            </div>
        );
    }

    return (
        <div className="cuadricula">
            {favoritas.map((obra) => <TarjetaObra key={obra.id} obra={obra} />)}
        </div>
    );
}