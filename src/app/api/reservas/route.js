import { z } from "zod";
import { NextResponse } from "next/server";
import { reservas } from "@/datos/reservas";
import { esquemaReserva } from "@/datos/esquemaReserva";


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