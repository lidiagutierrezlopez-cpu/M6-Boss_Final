import { obtenerObras } from "@/servicios/cleveland";
import TarjetaObra from "@/componentes/TarjetaObra";

export default async function Page ({ searchParams }) {
    const { busqueda } = await searchParams;
    const obras = await obtenerObras(busqueda);

    return (
        <>
            <form method="get">
                <input name="busqueda" placeholder="Escribe aquí..." defaultValue={busqueda}></input>
            </form>
            {obras && 
                obras.map((obra) => {
                    return <TarjetaObra key={obra.id} obra={obra} />
                })
            }
            {obras.length === 0 && <p>No se han encontrado obras</p>}
        </>
        
    );

}