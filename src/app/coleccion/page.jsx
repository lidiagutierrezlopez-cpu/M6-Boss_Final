import { obtenerObras } from "@/servicios/cleveland";
import TarjetaObra from "@/componentes/TarjetaObra";

export default async function Page ({ searchParams }) {
    const { busqueda } = await searchParams;
    const obras = await obtenerObras(busqueda);

    return (
        <>
            <h1>Colección</h1>
            <form className="flex gap-2 mb-8" method="get">
                <input className="campo max-w-md" name="busqueda" placeholder="Escribe aquí..." defaultValue={busqueda}></input>
                <button className="boton">Buscar</button>
            </form>
            <div className="cuadricula">
                {obras && 
                    obras.map((obra) => {
                        return <TarjetaObra key={obra.id} obra={obra} />
                    })
                }
            </div>
            
            {obras.length === 0 && <p className="text-suave">No se han encontrado obras</p>}
        </>
        
    );

}