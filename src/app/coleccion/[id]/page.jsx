import { obtenerObra } from "@/servicios/cleveland";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function Page ({ params }) {
    const { id } = await params;

    const obra = await obtenerObra(id);
    if (!obra) notFound();

    return (
        <section className="ficha">
            {obra.images?.web?.url && <img className="w-full rounded-lg max-h-[70vh] object-contain" src={obra.images.web.url} alt={obra.title} />}
            <div className="space-y-2">
                {obra.title && <h2>{obra.title}</h2>}
                {obra.creators?.[0]?.description && <h3>{obra.creators?.[0]?.description}</h3>}
                {obra.creation_date && <p>{obra.creation_date}</p>}
                {obra.technique && <p>{obra.technique}</p>}
                {obra.department && <p>{obra.department}</p>}
                {obra.description && <p>{obra.description}</p>}
                
                <Link className="enlace" href="/coleccion">
                    <p>Volver a la colección</p>
                </Link>
            </div>
        </section>
    );
}

export async function generateMetadata({ params }) {
    const { id } = await params;
    let obra;

    try {
        obra = await obtenerObra(id);
    } catch {
        return {title: "Colección"};
    }
    if (!obra) return { title: "Obra no encontrada" };
    
    return {title: obra.title};
}