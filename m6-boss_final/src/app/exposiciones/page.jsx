import exposiciones from "@/datos/exposiciones";
import Link from "next/link";

export default function Page () {
    return (
        <section>
            <h1>Exposiciones</h1>
            {exposiciones.map((expo) => (
                <Link key={expo.titulo} href={`/exposiciones/${expo.slug}`}>
                    <img src={expo.imagen} alt={expo.titulo} />
                    <h3>{expo.titulo}</h3>
                    <p>{expo.descripcion}</p>
                </Link>
            ))}
        </section>
    );
}