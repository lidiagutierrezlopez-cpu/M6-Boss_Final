'use client';
import Link from "next/link";

export default function ErrorExposicion({ reset }) {
    return (
        <section className="seccion text-center">
            <h2>Algo ha fallado</h2>
            <p className="text-suave mb-6">No se ha podido cargar la exposición. Inténtalo de nuevo en unos segundos.</p>
            <div className="flex justify-center gap-4">
                <button type="button" className="boton" onClick={() => reset()}>Reintentar</button>
                <Link href="/exposiciones" className="boton">Volver a las exposiciones</Link>
            </div>
        </section>
    );
}