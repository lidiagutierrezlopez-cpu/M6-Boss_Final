'use client';
import { useState } from "react";
import { esquemaReserva } from "@/datos/esquemaReserva";

export default function FormularioReserva ({ exposicionInicial, exposiciones }) {
    const [formulario, setFormulario] = useState({nombre: "", email: "", fecha: "", entradas: 1, exposiciones: exposicionInicial ? [exposicionInicial] : []});
    const [error, setError] = useState("");
    const [enviado, setEnviado] = useState(false);

    function manejarCambio(e) {
        setFormulario({...formulario, [e.target.name]: e.target.value});
    }

    function manejarCasilla(slug) {
        if (formulario.exposiciones.includes(slug)) {
            setFormulario({...formulario, exposiciones: formulario.exposiciones.filter((s) => s !== slug)});
        } else {
            setFormulario({...formulario, exposiciones: [...formulario.exposiciones, slug]});
        }
    }

    async function manejarEnvio(e) {
        e.preventDefault();
        setEnviado(false);

        const datos = {...formulario, entradas: Number(formulario.entradas)};
        const resultado = esquemaReserva.safeParse(datos);
        if (!resultado.success){
            setError(resultado.error.issues[0].message);
            return;
        }

        let respuesta;
        try {
            respuesta = await fetch("/api/reservas", { method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(datos)});
            
            if (!respuesta.ok) {
                const datosError = await respuesta.json();
                setError(datosError.error);
                return;
            }
        } catch {
            setError("No se ha podido enviar la reserva. Inténtalo de nuevo");
            return;
        }
        
        
        setError("");
        setEnviado(true);
        setFormulario({nombre: "", email: "", fecha: "", entradas: 1, exposiciones: []});
    }

    return (
        <form className="tarjeta p-6 max-w-xl space-y-4" onSubmit={manejarEnvio}>
            <div>
                <label className="etiqueta" htmlFor="nombre">Nombre</label>
                <input className="campo" id="nombre" name="nombre" type="text" value={formulario.nombre} onChange={manejarCambio} />
            </div>
            <div>
                <label className="etiqueta" htmlFor="email">Email</label>
                <input className="campo" id="email" name="email" type="email" value={formulario.email} onChange={manejarCambio} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label className="etiqueta" htmlFor="entradas">Entradas</label>
                    <input className="campo" id="entradas" name="entradas" type="number" min="1" max="10" value={formulario.entradas} onChange={manejarCambio} />
                </div>
                <div>
                    <label className="etiqueta" htmlFor="fecha">Fecha</label>
                    <input className="campo" id="fecha" name="fecha" type="date" value={formulario.fecha} onChange={manejarCambio} />
                </div>
            </div>

            <fieldset className="space-y-2">
                <legend className="etiqueta">Exposiciones</legend>
                {exposiciones.map((expo) => (
                    <label className="flex items-center gap-2" key={expo.slug}>
                        <input className="accent-acento" type="checkbox" checked={formulario.exposiciones.includes(expo.slug)} onChange={() => manejarCasilla(expo.slug)} />
                        {expo.titulo}
                    </label>
                ))}
            </fieldset>

            {error && <p className="text-error text-sm">{error}</p>}
            {enviado && <p className="text-exito text-sm">Reserva confirmada</p>}
            <button className="boton" type="submit">Reservar</button>
        </form>
    );
}