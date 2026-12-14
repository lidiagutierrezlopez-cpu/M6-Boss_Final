export default function Loading() {
    return (
        <div className="cuadricula">
            {Array.from({ length: 8 }).map((a, i) => (
                <div key={i} className="tarjeta aspect-square animate-pulse" />
            ))}
        </div>
    );
}