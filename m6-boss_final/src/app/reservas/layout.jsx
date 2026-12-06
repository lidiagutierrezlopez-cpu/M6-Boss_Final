import Link from "next/link";

export default function ReservasLayout({ children }) {
    return (
        <>
            <nav className="flex gap-6 mb-8 border-b border-borde pb-3">
                <Link className="enlace" href="/reservas">Nueva reserva</Link>
                <Link className="enlace" href="/reservas/mis-reservas">Mis reservas</Link>
            </nav>
            <h1>Reservas</h1>
            {children}
        </>
    );
}
