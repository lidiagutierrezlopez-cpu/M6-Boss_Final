import TarjetaObra from "@/componentes/TarjetaObra";
import exposiciones from "@/datos/exposiciones";
import { obtenerObrasPorDepartamento } from "@/servicios/cleveland";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function Page ({ params }) {
    const { slug } = await params;
    const expo = exposiciones.find((e) => e.slug === slug);
    if (!expo) notFound();

    const obras = await obtenerObrasPorDepartamento(expo.departamento);

    return (
        <section>
            <img src={expo.imagen} alt={expo.titulo} />
            <h1>{expo.titulo}</h1>
            <p>{expo.descripcion}</p>

            <Link href={`/reservas?exposicion=${expo.slug}`}>
                Reservar visita
            </Link>

            {obras.map((obra) => (
                <TarjetaObra key={obra.id} obra={obra} />
            ))}
        </section>
    );
}

export async function generateMetadata({ params }) {
    const { slug } = await params;

    const expo = exposiciones.find((e) => e.slug === slug);

    if (!expo || !expo.titulo) return {title: "Exposición no encontrada"};

    return {title: expo.titulo, description: expo.descripcion};
}

export async function generateStaticParams() {
    return exposiciones.map((e) => ({slug: e.slug}));
}