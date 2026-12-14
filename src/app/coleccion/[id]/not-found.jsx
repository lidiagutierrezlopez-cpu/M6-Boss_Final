import Link from "next/link";

export default function NotFound (){
    return (
        <section className="seccion text-center">
            <h1>Obra no encontrada</h1>
            <p className="text-suave mb-6">Esta obra se ha perdido en el almacén</p>
            <Link className="boton" href="/coleccion">Volver a la colección</Link>
        </section>
    );
}