import exposiciones from "@/datos/exposiciones";
import Link from "next/link";

export default function Page () {
    return (
        <section>
            <h1>Exposiciones</h1>
            <div className="cuadricula">
                {exposiciones.map((expo) => (
                    <Link className="tarjeta block" key={expo.titulo} href={`/exposiciones/${expo.slug}`}>
                        <img className="w-full aspect-video object-cover" src={expo.imagen} alt={expo.titulo} />
                        <div className="p-4">
                            <h3>{expo.titulo}</h3>
                            <p>{expo.descripcion}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}