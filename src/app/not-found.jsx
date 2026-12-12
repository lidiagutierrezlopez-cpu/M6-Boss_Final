import Link from "next/link";

export default function NotFound (){
    return (
        <section className="seccion text-center">
            <h1 className="text-suave">Página no encontrada</h1>
            <p className="text-suave mb-6">La página no existe</p>
            <Link className="boton" href="/">Volver al inicio</Link>
        </section>
    );
}