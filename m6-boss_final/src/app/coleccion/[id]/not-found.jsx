import Link from "next/link";

export default function NotFound (){
    return (
        <section>
            <p>Esta obra se ha perdido en el almacén</p>
            <Link href="/coleccion">
                <p>Volver a la colección</p>
            </Link>
        </section>
    );
}