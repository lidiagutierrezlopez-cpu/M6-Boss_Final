import { z } from "zod";
import { NextResponse } from "next/server";
import { reservas } from "@/datos/reservas";
import exposiciones from "@/datos/exposiciones";

const esquemaReserva = z.object({
    nombre: z.string()
             .trim()
             .min(2, "El nombre es demasiado corto"),
    email: z.email("Introduce un email válido"),
    entradas: z.number({ error: "Escribe cuántas entradas quieres" })
               .int("Tiene que ser un número entero")
               .min(1, "Mínimo 1 entrada")
               .max(10, "Máximo 10 entradas por reserva"),
    fecha: z.string()
            .min(1, "Elige una fecha"),
    exposiciones: z.array(z.enum(exposiciones.map((e) => e.slug)))
                   .min(1, "Elige al menos una exposición"),
});

export function GET () {
    return NextResponse.json(reservas);
}

export async function POST (request) {
    const datos = await request.json();

    const resultado = esquemaReserva.safeParse(datos);
    if (!resultado.success) return NextResponse.json({error: resultado.error.issues[0].message}, {status: 400});

    const nueva = {id: crypto.randomUUID(), ...resultado.data};

    reservas.push(nueva);
    return NextResponse.json(nueva, {status: 201});
}