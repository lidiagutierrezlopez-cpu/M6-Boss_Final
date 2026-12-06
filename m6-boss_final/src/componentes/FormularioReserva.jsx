'use client';
import { useState } from "react";
import { esquemaReserva } from "@/datos/esquemaReserva";
import exposiciones from "@/datos/exposiciones";

export default function FormularioReserva ({ exposicionInicial }) {
    const [formulario, setFormulario] = useState({nombre: "", email: "", fecha: "", entradas: 1, exposiciones: exposicionInicial ? [exposicionInicial] : []});
    const [error, setError] = useState("");
    const [enviado, setEnviado] = useState(false);

    function manejarCambio(e) {
        setFormulario({...formulario, [e.target.name]: e.target.value});
    }

    function manejarCasilla(slug) {
        if (formulario.exposiciones.includes(slug)) {
            setFormulario({...formulario, exposiciones: formulario.exposiciones.filter((e) => e.slug === slug)})
        } else {
            setFormulario({...formulario, exposiciones: [...formulario.exposiciones, slug]})
        }
    }

    async function manejarEnvio(e) {
        e.preventDefault();

        const datos = {...formulario, entradas: Number(formulario.entradas)};
        const resultado = esquemaReserva.safeParse(datos);
        if (!resultado.success){
            setError(resultado.error.issues[0].message);
            return;
        }

        const respuesta = await fetch("/api/reservas", { method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(datos)});
        if (!respuesta.ok) {
            const datosError = await respuesta.json();
            setError(datosError.error);
            return;
        }
        setError("");
        setEnviado(true);
        setFormulario({nombre: "", email: "", fecha: "", entradas: 1, exposiciones: []})
    }

    return (
        <form onSubmit={manejarEnvio}>
            <label htmlFor="nombre">Nombre</label>
            <input id="nombre" name="nombre" type="text" value={formulario.nombre} onChange={manejarCambio} />
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={formulario.email} onChange={manejarCambio} />
            <label htmlFor="entradas">Entradas</label>
            <input id="entradas" name="entradas" type="number" min="1" max="10" value={formulario.entradas} onChange={manejarCambio} />
            <label htmlFor="fecha">Fecha</label>
            <input id="fecha" name="fecha" type="date" value={formulario.fecha} onChange={manejarCambio} />

            <p>Exposiciones</p>
            {exposiciones.map((expo) => (
                <label key={expo.slug}>
                    <input type="checkbox" checked={formulario.exposiciones.includes(expo.slug)} onChange={() => manejarCasilla(expo.slug)} />
                    {expo.titulo}
                </label>
            ))}

            {error && <p>{error}</p>}
            {enviado && <p>Reserva confirmada</p>}
            <button type="submit">Reservar</button>
        </form>
    );
}