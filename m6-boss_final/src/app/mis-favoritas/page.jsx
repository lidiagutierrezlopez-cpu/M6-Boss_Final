import ListaFavoritas from "@/componentes/ListaFavoritas";

export const metadata = {title: "Mis favoritas"};

export default function Page () {
    return (
        <div>
            <h1>Mis favoritas</h1>
            <ListaFavoritas />
        </div>
    )
}