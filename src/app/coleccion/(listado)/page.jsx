import { obtenerObras } from "@/servicios/cleveland";
import TarjetaObra from "@/componentes/TarjetaObra";

export default async function Page ({ searchParams }) {
    const { busqueda } = await searchParams;
    let obras = [];
    let hayError = false;

    try {
        obras = await obtenerObras(busqueda);
    } catch {
        hayError = true;
    }

    return (
        <>
            <h1>Colección</h1>
            <form className="flex gap-2 mb-8" method="get">
                <input className="campo max-w-md" name="busqueda" placeholder="Escribe aquí..." defaultValue={busqueda} />
                <button type="submit" className="boton">Buscar</button>
            </form>
            {hayError && <p className="text-suave">No se han podido cargar las obras. Inténtalo más tarde.</p>}
            {!hayError && obras.length === 0 && <p className="text-suave">No se han encontrado obras</p>}
            {!hayError && obras.length !== 0 &&
                <div className="cuadricula">
                    {obras.map((obra) => {
                            return <TarjetaObra key={obra.id} obra={obra} />
                    })}
                </div>
            }
        </>
        
    );

}