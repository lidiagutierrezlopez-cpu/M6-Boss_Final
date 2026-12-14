import exposiciones from "@/datos/exposiciones";
import Link from "next/link";

export default function LayoutExposiciones({ children }) {
    return (
        <>
            <nav className="flex justify-center gap-6 mb-8 border-b border-borde pb-3">
                {exposiciones.map((e) => (
                    <Link key={e.slug} className="enlace text-sm flex flex-wrap gap-4 mb-8" href="/exposicion">{e.titulo}</Link>
                ))}
            </nav>
            <h1>Exposiciones</h1>
            {children}
        </>
    );
}
