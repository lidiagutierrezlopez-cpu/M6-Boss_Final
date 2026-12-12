import Link from "next/link";

export default function NotFound (){
    return (
        <section className="seccion text-center">
            <h1 className="text-suave">Página no encontrada</h1>
            <Link className="boton" href="/">
                <p className="text-suave mb-6">Volver a la página de inicio</p>
            </Link>
        </section>
    );
}