'use client';

export default function ErrorGeneral({ error, reset }) {
    return (
        <section className="seccion text-center">
            <h2>Algo ha fallado</h2>
            <p className="text-suave mb-6">No se han podido cargar los datos. Inténtalo de nuevo en unos segundos.</p>
            <button type="button" className="boton" onClick={() => reset()}>Reintentar</button>
        </section>
    );
}