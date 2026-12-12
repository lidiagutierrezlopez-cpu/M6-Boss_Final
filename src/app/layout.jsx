import "./globals.css";
import Link from "next/link";

export const metadata = {title: "Museo en tu bolsillo", description: "Explora obras del Cleveland Museum of Art, descubre exposiciones temáticas y reserva tu visita."};

export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body className="min-h-screen flex flex-col">
                
                <header className="bg-superficie border-b border-borde sticky top-0 z-10">
                    <div className="contenedor flex items-center justify-between py-4">
                        <Link href="/" className="enlace font-titulo text-2xl">Museo en tu bolsillo</Link>
                        <nav className="flex gap-6 flex-wrap">
                            <Link href="/coleccion" className="enlace">Colección</Link>
                            <Link href="/exposiciones" className="enlace">Exposiciones</Link>
                            <Link href="/reservas" className="enlace">Reservas</Link>
                        </nav>
                    </div>
                </header>

                <main className="contenedor py-8 flex-1">
                    {children}
                </main>

                <footer className="border-t border-borde">
                    <div className="contenedor py-6 text-sm text-suave">
                        <p className="font-titulo text-texto">Museo en tu bolsillo</p>
                        <p>Lidia Gutiérrez López</p>
                    </div>
                </footer>

            </body>
        </html>
    );
}
