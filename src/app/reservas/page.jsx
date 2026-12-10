import FormularioReserva from "@/componentes/FormularioReserva";

export default async function Page ({ searchParams }) {
    const { exposicion } = await searchParams;

    return (
        <section>
            <h2>Reservar visita</h2>
            <FormularioReserva exposicionInicial={exposicion}/>
        </section>
    );
}