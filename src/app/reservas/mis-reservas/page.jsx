import { reservas } from "@/datos/reservas";
import exposiciones from "@/datos/exposiciones";
import BotonCancelar from "@/componentes/BotonCancelar";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function Page () {
    if (reservas.length === 0) {
        return (
            <>
                <p className="text-suave mb-4">Todavía no hay reservas</p>
                <Link className="boton" href="/reservas">Hacer una reserva</Link>
            </>
        );
    }
    return (
        <div className="space-y-4">
            {reservas.map((r) => (
                <article className="tarjeta p-4" key={r.id}>
                    <h3>{r.nombre}</h3>
                    <p>Fecha: {r.fecha}</p>
                    <p>Entradas: {r.entradas}</p>
                    <p className="text-sm text-suave">{r.email}</p>
                    <p>Exposiciones: {r.exposiciones.map((slug) => exposiciones.find((e) => e.slug === slug)?.titulo).join(", ")}</p>
                    <BotonCancelar id={r.id} />
                </article>
            ))}
        </div>
    );
}