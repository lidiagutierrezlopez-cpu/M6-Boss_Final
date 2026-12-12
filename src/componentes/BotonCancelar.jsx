'use client';
import { useRouter } from "next/navigation";

export default function BotonCancelar ({ id }) {
    const router = useRouter();

    async function cancelar () {
        const respuesta = await fetch(`/api/reservas/${id}`, {method: "DELETE"});
        if (respuesta.ok) router.refresh();
    }

    return <button type="button" className="text-sm text-error hover:underline" onClick={cancelar}>Cancelar reserva</button>;
}