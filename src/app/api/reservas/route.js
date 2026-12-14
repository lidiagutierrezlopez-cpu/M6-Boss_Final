import { NextResponse } from "next/server";
import { reservas } from "@/datos/reservas";
import { esquemaReserva } from "@/datos/esquemaReserva";

export const dynamic = "force-dynamic";

export function GET () {
    return NextResponse.json(reservas);
}

export async function POST (request) {
    let datos;
    try {
        datos = await request.json();
    } catch {
        return NextResponse.json({error: "El cuerpo de la petición no es válido"}, {status: 400});
    }
    
    const resultado = esquemaReserva.safeParse(datos);
    if (!resultado.success) return NextResponse.json({ error: resultado.error.issues[0].message, errores: resultado.error.issues.map((i) => i.message) }, {status: 400});

    const nueva = {id: crypto.randomUUID(), ...resultado.data};

    reservas.push(nueva);
    return NextResponse.json(nueva, {status: 201});
}