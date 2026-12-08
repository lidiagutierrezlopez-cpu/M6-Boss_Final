import Link from "next/link";

export default function Header() {
    return (
        <header className="bg-superficie border-b border-borde sticky top-0 z-10">
            <div className="contenedor flex items-center justify-between py-4">
                <Link href="/" className="enlace font-titulo text-2xl">Museo en tu bolsillo</Link>
                <nav className="flex gap-6 flex-wrap">
                    <Link href="/coleccion" className="enlace">Colección</Link>
                    <Link href="/exposiciones" className="enlace">Exposiciones</Link>
                    <Link href="/reservas" className="enlace">Reservas</Link>
                    <Link href="/mis-favoritas" className="enlace">Mis Favoritas</Link>
                </nav>
            </div>
        </header>
    );
}