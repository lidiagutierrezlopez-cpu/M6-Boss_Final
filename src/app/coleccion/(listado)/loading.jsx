export default function Loading() {
    return (
        <div className="cuadricula">
            {Array.from({ length: 8 }).map((a) => (
                <div key={a} className="tarjeta aspect-square animate-pulse" />
            ))}
        </div>
    );
}