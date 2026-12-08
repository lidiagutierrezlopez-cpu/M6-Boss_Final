import Link from "next/link";
import BotonFavorito from "./BotonFavorito";

export default function TarjetaObra ({ obra }){
    return (
        <div className="tarjeta relative group">
            <Link className="block p-3" href={`/coleccion/${obra.id}`}>
                <img className="w-full aspect-square object-cover rounded-md" src={obra.images.web.url} alt={obra.title} />
                <p className="font-semibold line-clamp-2">{obra.title}</p>
                <p className="text-sm text-suave">{obra.creators[0]?.description ?? "Autor desconocido"}</p>
            </Link>
            <div className="absolute top-4 right-4">
                <BotonFavorito obra={{ id: obra.id, title: obra.title, images: obra.images, creators: obra.creators }} />
            </div>
        </div>
    );
}