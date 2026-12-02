import Link from "next/link";

export default function Header() {
    return (
        <nav>
            <Link href="/" className="inline-block m-1 px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600">Inicio</Link>
            <div>
                <Link href="/coleccion" className="inline-block m-1 px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600">Colección</Link>
                <Link href="/exposiciones" className="inline-block m-1 px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600">Exposiciones</Link>
                <Link href="/reservas" className="inline-block m-1 px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600">Reservas</Link>
                <Link href="/mis-favoritas" className="inline-block m-1 px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600">Mis Favoritas</Link>
            </div>
        </nav>
    )
}