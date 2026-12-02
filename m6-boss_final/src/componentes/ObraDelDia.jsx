import Link from "next/link";

async function obtenerObraDelDia() {
    const numeroDelDia = Math.floor(Date.now() / (1000*60*60*24)) % 500;
    const url = `https://openaccess-api.clevelandart.org/api/artworks/?has_image=1&limit=1&skip=${numeroDelDia}`;

    const respuesta = await fetch(url, {next: { revalidate: 86400 }});
    if (!respuesta.ok) throw new Error();

    const datos = await respuesta.json();
    return datos.data[0];
}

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