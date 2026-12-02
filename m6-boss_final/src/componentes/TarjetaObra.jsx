import Link from "next/link";

export default function TarjetaObra ({ obra }){
    return (
        <Link href={`/coleccion/${obra.id}`}>
            <img src={obra.images.web.url} alt={obra.title} />
            <p>{obra.title} · {obra.creators[0]?.description ?? "Autor desconocido"}</p>
        </Link>
    );
}