import { obtenerObra } from "@/servicios/cleveland";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function Page ({ params }) {
    const { id } = await params;

    const obra = await obtenerObra(id);
    if (!obra) notFound();

    return (
        <section>
            <img src={obra.images.web.url} alt={obra.title} />
            {obra.title && <h2>{obra.title}</h2>}
            {obra.creators[0]?.description && <h3>{obra.creators[0]?.description}</h3>}
            {obra.creation_date && <p>{obra.creation_date}</p>}
            {obra.technique && <p>{obra.technique}</p>}
            {obra.department && <p>{obra.department}</p>}
            <Link href="/coleccion">
                <p>Volver a la colección</p>
            </Link>
        </section>
    );
}

export async function generateMetadata({ params }) {
    const { id } = await params;

    const obra = await obtenerObra(id);

    if (!obra || !obra.title) return {title: "Obra no encontrada"};

    return {title: obra.title};
}