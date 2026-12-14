import { NextResponse } from "next/server";
import { reservas } from "@/datos/reservas";

export const dynamic = "force-dynamic";

export async function DELETE (request, { params }) {
    const { id } = await params;

    const posicion = reservas.findIndex((r) => r.id === id);
    if (posicion === -1) return NextResponse.json({error: "Reserva no encontrada"}, {status: 404});

    reservas.splice(posicion, 1);
    return new Response(null, {status: 204});
}

export async function GET (request, { params }) {
    const { id } = await params;

    const reserva = reservas.find((r) => r.id === id);
    if (!reserva) return NextResponse.json({error: "Reserva no encontrada"}, {status: 404});

    return NextResponse.json(reserva);
}