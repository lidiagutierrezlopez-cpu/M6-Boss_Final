export async function obtenerObraDelDia() {
    const numeroDelDia = Math.floor(Date.now() / (1000*60*60*24)) % 500;
    const url = `https://openaccess-api.clevelandart.org/api/artworks/?has_image=1&limit=20&skip=${numeroDelDia}`;

    const respuesta = await fetch(url, {next: { revalidate: 86400 }});
    if (!respuesta.ok) throw new Error();

    const datos = await respuesta.json();
    return datos.data.find((o) => o.description) ?? datos.data[0];
}

export async function obtenerObras(busqueda) {
    let url = `https://openaccess-api.clevelandart.org/api/artworks/?has_image=1&limit=12`;
    
    if (busqueda) url += `&q=${encodeURIComponent(busqueda)}`;
    const respuesta = await fetch(url, {next: { revalidate: 86400 }});
    
    if (!respuesta.ok) throw new Error();

    const datos = await respuesta.json();
    return datos.data;
}

export async function obtenerObra(id) {
    const url = `https://openaccess-api.clevelandart.org/api/artworks/${id}`;
    
    const respuesta = await fetch(url, {next: { revalidate: 86400 }});
    
    if (respuesta.status === 404) return null;
    if (!respuesta.ok) throw new Error();
    
    const datos = await respuesta.json();
    return datos.data;
}

export async function obtenerObrasPorDepartamento(departamento) {
    const url = `https://openaccess-api.clevelandart.org/api/artworks/?has_image=1&limit=12&department=${encodeURIComponent(departamento)}`;

    const respuesta = await fetch(url, {next: { revalidate: 86400 }});
    
    if (!respuesta.ok) throw new Error();

    const datos = await respuesta.json();
    return datos.data;
}