import Link from "next/link";
import BotonFavorito from "./BotonFavorito";

export default function TarjetaObra ({ obra }){
    return (
        <div className="tarjeta relative group">
            <Link className="block" href={`/coleccion/${obra.id}`}>
                <img className="w-full aspect-square object-cover" src={obra.images.web.url} alt={obra.title} />
                <p className="font-semibold line-clamp-2">{obra.title}</p>
                <p className="text-sm text-suave">{obra.creators[0]?.description ?? "Autor desconocido"}</p>
            </Link>
            <BotonFavorito obra={{ id: obra.id, title: obra.title, images: obra.images, creators: obra.creators }} />
        </div>
    );
}