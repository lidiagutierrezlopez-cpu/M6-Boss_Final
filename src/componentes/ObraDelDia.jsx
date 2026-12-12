import Link from "next/link";
import { obtenerObraDelDia } from "@/servicios/cleveland";

export default async function ObraDelDia (){
    let obra;
    try{
        obra = await obtenerObraDelDia();
        if (!obra) throw new Error();
    } catch {
        return (
            <section className="seccion text-suave">
                <p>No se ha podido cargar la obra del día</p>
            </section>
        );
    }

    return (
        <section className="seccion">
            <h2>Obra del día</h2>
            <Link className="ficha tarjeta p-6" href={`/coleccion/${obra.id}`}>
                <img className="w-full rounded-lg max-h-[70vh] object-contain" src={obra.images?.web?.url} alt={obra.title} />
                <div>
                    <h3>{obra.title}</h3>
                    <p className="text-suave">{obra.creators?.[0]?.description ?? "Autor desconocido"}</p>
                    {obra.description && <p>{obra.description}</p>}
                </div>
            </Link>
        </section>
    );
}