export function leerFavoritas() {
    const lista = localStorage.getItem("favoritas") ?? "[]";
    return JSON.parse(lista);
}

export function guardarFavoritas(lista) {
    localStorage.setItem("favoritas", JSON.stringify(lista));
}