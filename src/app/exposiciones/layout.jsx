import exposiciones from "@/datos/exposiciones";
import Link from "next/link";

export default function LayoutExposiciones({ children }) {
    return (
        <>
            <nav className="flex flex-wrap justify-center gap-6 mb-8 border-b border-borde pb-3">
                {exposiciones.map((e) => (
                    <Link key={e.slug} className="enlace text-sm" href={`/exposiciones/${e.slug}`}>{e.titulo}</Link>
                ))}
            </nav>
            {children}
        </>
    );
}
