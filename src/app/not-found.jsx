import Link from "next/link";

export default function NotFound (){
    return (
        <section>
            <p className="text-suave">Página no encontrada</p>
            <Link className="boton" href="/">
                <p>Volver a la página de inicio</p>
            </Link>
        </section>
    );
}