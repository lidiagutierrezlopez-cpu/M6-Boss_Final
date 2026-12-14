'use client';
import Link from "next/link";

export default function ErrorColeccion({ reset }) {
    return (
        <section className="seccion text-center">
            <h2>Algo ha fallado</h2>
            <p className="text-suave mb-6">No se ha podido cargar esta obra. Inténtalo de nuevo en unos segundos.</p>
            <div className="flex justify-center gap-4">
                <button type="button" className="boton" onClick={() => reset()}>Reintentar</button>
                <Link href="/coleccion" className="boton">Volver a la colección</Link>
            </div>
        </section>
    );
}