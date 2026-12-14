import Link from "next/link";
import ObraDelDia from "@/componentes/ObraDelDia";
import CarruselExposiciones from "@/componentes/CarruselExposiciones";
import exposiciones from "@/datos/exposiciones";
import { Suspense } from "react";

export default function Home() {
    return (
        <>
            <section className="seccion text-center">
                <h1>Museo en tu bolsillo</h1>
                <p className="text-lg text-suave max-w-2xl mx-auto">Miles de obras de arte, a un clic de distancia</p>
                <Link className="boton mt-6" href="/coleccion">Explorar la colección</Link>
            </section>
            <Suspense fallback={<div className="tarjeta h-64 animate-pulse" />}>
                <ObraDelDia />
            </Suspense>
            <CarruselExposiciones exposiciones={exposiciones} />
        </>
        
    );
}