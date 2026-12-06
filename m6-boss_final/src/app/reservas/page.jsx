import FormularioReserva from "@/componentes/FormularioReserva";

export default async function Page ({ searchParams }) {
    const { exposicion } = await searchParams;

    return (
        <>
            <h1>Reservar visita</h1>
            <FormularioReserva exposicionInicial={exposicion}/>
        </>
    );
}