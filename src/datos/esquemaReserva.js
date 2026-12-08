import exposiciones from "@/datos/exposiciones";
import { z } from "zod";

export const esquemaReserva = z.object({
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