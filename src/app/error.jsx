'use client';

export default function Error({ error, reset }) {
    return (
        <div>
            <h2>Algo ha fallado</h2>
            <button onClick={() => reset()}>Reintentar</button>
        </div>
    );
}