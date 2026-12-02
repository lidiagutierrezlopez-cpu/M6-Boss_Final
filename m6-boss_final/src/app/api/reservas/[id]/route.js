import { NextResponse } from "next/server";
import { reservas } from "@/datos/reservas";

export async function DELETE (request, { params }) {
    const { id } = await params;

    const posicion = reservas.findIndex((r) => r.id === id);
    if (posicion === -1) return NextResponse.json({error: "Reserva no encontrada"}, {status: 404});

    const reservaBorrada = reservas.splice(posicion, 1);
    return NextResponse.json(reservaBorrada[0]);
}