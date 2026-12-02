import Link from "next/link";
import { obtenerObraDelDia } from "@/servicios/cleveland";

export default async function ObraDelDia (){
    let obra;
    try{
        obra = await obtenerObraDelDia();
        if (!obra) throw new Error();
    } catch {
        return (
            <section>
                <p>No se ha podido cargar la obra del día</p>
            </section>
        );
    }

    return (
        <section>
            <h2>Obra del día</h2>
            <Link href={`/coleccion/${obra.id}`}>
                <img src={obra.images.web.url} alt={obra.title} />
                <p>{obra.title} · {obra.creators[0]?.description ?? "Autor desconocido"}</p>
            </Link>
        </section>
    );
}