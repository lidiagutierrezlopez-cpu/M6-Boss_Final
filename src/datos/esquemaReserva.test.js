import { describe, it, expect } from "vitest";
import { esquemaReserva } from "./esquemaReserva";

const reservaValida = {
    nombre: "Ejemplo",
    email: "ejemplo@gmail.com",
    entradas: 2,
    fecha: "2026-12-20",
    exposiciones: ["arte-japones"],
};

describe("esquemaReserva", () => {
    
    it("acepta una reserva válida", () => {
        const resultado = esquemaReserva.safeParse(reservaValida);
        expect(resultado.success).toBe(true);
    });

    it("rechaza un nombre de menos de 2 letras", () => {
        const resultado = esquemaReserva.safeParse({ ...reservaValida, nombre: "E" });
        expect(resultado.success).toBe(false);
        expect(resultado.error.issues[0].message).toBe("El nombre es demasiado corto");
    });

    it("rechaza un email sin formato válido", () => {
        const resultado = esquemaReserva.safeParse({ ...reservaValida, email: "ejemplo.com" });
        expect(resultado.success).toBe(false);
        expect(resultado.error.issues[0].message).toBe("Introduce un email válido");
    });

    it("rechaza 0 entradas", () => {
        const resultado = esquemaReserva.safeParse({ ...reservaValida, entradas: 0 });
        expect(resultado.success).toBe(false);
        expect(resultado.error.issues[0].message).toBe("Mínimo 1 entrada");
    });

    it("rechaza más de 10 entradas", () => {
        const resultado = esquemaReserva.safeParse({ ...reservaValida, entradas: 11 });
        expect(resultado.success).toBe(false);
        expect(resultado.error.issues[0].message).toBe("Máximo 10 entradas por reserva");
    });

    it("rechaza una reserva sin exposiciones", () => {
        const resultado = esquemaReserva.safeParse({ ...reservaValida, exposiciones: [] });
        expect(resultado.success).toBe(false);
        expect(resultado.error.issues[0].message).toBe("Elige al menos una exposición");
    });

    it("rechaza una exposición que no existe", () => {
        const resultado = esquemaReserva.safeParse({ ...reservaValida, exposiciones: ["inventada"] });
        expect(resultado.success).toBe(false);
    });

    it("rechaza una reserva sin fecha", () => {
        const resultado = esquemaReserva.safeParse({ ...reservaValida, fecha: "" });
        expect(resultado.success).toBe(false);
        expect(resultado.error.issues[0].message).toBe("Elige una fecha");
    });

});