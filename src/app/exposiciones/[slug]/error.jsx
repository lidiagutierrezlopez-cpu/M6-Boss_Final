'use client';
import Link from "next/link";

export default function ErrorColeccion({ error, reset }) {
    return (
        <section className="seccion text-center">
            <h2>Algo ha fallado</h2>
            <p className="text-suave mb-6">No se ha podido cargar la exposición. Inténtalo de nuevo en unos segundos.</p>
            <button type="button" className="boton" onClick={() => reset()}>Reintentar</button>
            <Link href="/exposiciones" className="boton">Volver a las exposiciones</Link>
        </section>
    );
}