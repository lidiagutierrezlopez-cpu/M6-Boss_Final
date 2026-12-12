import TarjetaObra from "@/componentes/TarjetaObra";
import exposiciones from "@/datos/exposiciones";
import { obtenerObrasPorDepartamento } from "@/servicios/cleveland";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export default async function Page ({ params }) {
    const { slug } = await params;
    const expo = exposiciones.find((e) => e.slug === slug);
    if (!expo) notFound();
    
    let hayError = false;
    let obras = [];
    try {
        obras = await obtenerObrasPorDepartamento(expo.departamento);
    } catch {
        hayError = true;
    }

    return (
        <>
            <section className="ficha">
                <img className="w-full rounded-lg max-h-[70vh] object-contain" src={expo.imagen} alt={expo.titulo} />
                <div className="space-y-2">
                    <h1>{expo.titulo}</h1>
                    <p>{expo.descripcion}</p>

                    <Link className="enlace" href={`/reservas?exposicion=${expo.slug}`}>
                        Reservar visita
                    </Link>
                </div>
                
            </section>

            <h2 className="mt-6 mb-4">Obras de la exposición</h2>
            <div className="cuadricula">
                {hayError && <p className="text-suave">No se han podido cargar las obras. Inténtalo más tarde.</p>}
                {!hayError && obras.length === 0 && <p className="text-suave">No se han encontrado obras</p>}
                {!hayError && obras.length !== 0 && obras.map((obra) => (
                    <TarjetaObra key={obra.id} obra={obra} />
                ))}
            </div>
        </>
    );
}

export async function generateMetadata({ params }) {
    const { slug } = await params;

    const expo = exposiciones.find((e) => e.slug === slug);

    if (!expo || !expo.titulo) return {title: "Exposición no encontrada"};

    return {title: expo.titulo, description: expo.descripcion};
}

export async function generateStaticParams() {
    return exposiciones.map((e) => ({slug: e.slug}));
}