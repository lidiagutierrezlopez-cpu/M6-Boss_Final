'use client';
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function BotonCancelar ({ id }) {
    const [error, setError] = useState("");
    const router = useRouter();
    
    async function cancelar () {
        let respuesta;
        try {
            respuesta = await fetch(`/api/reservas/${id}`, {method: "DELETE"});
        } catch {
            setError("No se ha podido cancelar la reserva");
            return;
        }
        
        if (!respuesta.ok) {
            setError("No se ha podido cancelar la reserva");
            return;
        }
        
        router.refresh();
    }

    return (
        <>
            <button type="button" className="text-sm text-error hover:underline" onClick={cancelar}>Cancelar reserva</button>   
            {error && <p className="text-sm text-error">{error}</p>}
        </>
    );
}