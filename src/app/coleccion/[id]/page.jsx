import BotonFavorito from "@/componentes/BotonFavorito";
import { obtenerObra } from "@/servicios/cleveland";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function Page ({ params }) {
    const { id } = await params;

    const obra = await obtenerObra(id);
    if (!obra) notFound();

    return (
        <section className="ficha">
            <img className="w-full rounded-lg max-h-70vh object-contain" src={obra.images.web.url} alt={obra.title} />
            <div className="space-y-2">
                <div className="flex items-start justify-between gap-4">
                    {obra.title && <h2>{obra.title}</h2>}
                    <BotonFavorito obra={{ id: obra.id, title: obra.title, images: obra.images, creators: obra.creators }} />
                </div>
                {obra.creators[0]?.description && <h3>{obra.creators[0]?.description}</h3>}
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

    const obra = await obtenerObra(id);

    if (!obra || !obra.title) return {title: "Obra no encontrada"};

    return {title: obra.title};
}