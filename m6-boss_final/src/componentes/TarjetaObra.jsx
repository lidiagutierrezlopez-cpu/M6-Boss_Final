import Link from "next/link";

export default function TarjetaObra ({ obra }){
    return (
        <Link className="tarjeta block" href={`/coleccion/${obra.id}`}>
            <img className="w-full aspect-square object-cover" src={obra.images.web.url} alt={obra.title} />
            <p className="font-semibold line-clamp-2">{obra.title}</p>
            <p className="text-sm text-suave">{obra.creators[0]?.description ?? "Autor desconocido"}</p>
        </Link>
    );
}