# Museo en tu bolsillo

Aplicación web de un museo hecha con Next.js 16 y App Router. Junta mis entregas anteriores de la asignatura: la galería que consume la API del Cleveland Museum of Art (M2), el formulario de reservas con validación (M4) y el estilo con Tailwind CSS (M5).

**Producción:** https://m6bossfinal.vercel.app/

## Funcionalidades

- **Inicio:** obra del día (cambia cada 24 horas) y carrusel de exposiciones.
- **Colección:** obras de la API de Cleveland con buscador.
- **Ficha de obra** (`/coleccion/[id]`): imagen, autor, fecha, técnica, departamento y descripción.
- **Exposiciones** (`/exposiciones/[slug]`): cinco salas temáticas, cada una con las obras de un departamento del museo. Tienen un layout propio con un submenú para saltar de una sala a otra.
- **Reservas:** formulario para reservar una visita a una o varias exposiciones. Si entras desde el carrusel, la exposición ya viene marcada.
- **Mis reservas:** lista de reservas hechas, con opción de cancelarlas.
- Modo oscuro automático según el sistema.
- Páginas propias para errores y para rutas que no existen. Si falla la API de Cleveland en la colección o en una exposición, solo esa parte muestra un aviso y el resto de la página sigue funcionando, y la ficha de obra y las exposiciones tienen su propia página de error.

## Rutas

| Ruta | Tipo | Qué hace |
|---|---|---|
| `/` | Servidor | Inicio con obra del día y carrusel |
| `/coleccion` | Servidor | Lista de obras y buscador (`?busqueda=`) |
| `/coleccion/[id]` | Servidor | Ficha de una obra, con `notFound()` si no existe |
| `/exposiciones` | Estática | Lista de exposiciones |
| `/exposiciones/[slug]` | Estática | Exposición prerenderizada con `generateStaticParams` |
| `/reservas` | Servidor + formulario cliente | Nueva reserva (`?exposicion=` la marca) |
| `/reservas/mis-reservas` | Dinámica | Reservas guardadas |

## API propia

| Método | Ruta | Respuestas |
|---|---|---|
| `GET` | `/api/reservas` | 200 con la lista de reservas |
| `POST` | `/api/reservas` | 201 con la reserva creada, 400 con el primer error y la lista completa de errores de validación |
| `GET` | `/api/reservas/[id]` | 200 con la reserva, 404 si no existe |
| `DELETE` | `/api/reservas/[id]` | 204 sin contenido, 404 si no existe |

La API la consume la propia app: el formulario hace el `POST` y el botón de cancelar hace el `DELETE`. El esquema de validación con Zod está en `datos/esquemaReserva.js` y lo usan tanto el formulario como la API.

## Servidor y cliente

Todo es Server Component por defecto. Solo llevan `'use client'` los componentes que necesitan interactividad o APIs del navegador:

- `CarruselExposiciones`: estado del índice y botones. Recibe las exposiciones por props desde la página de servidor.
- `FormularioReserva`: estado del formulario y envío a la API. También recibe las exposiciones por props. El formulario importa el esquema de Zod, lo que añade la librería al JavaScript del cliente. Lo mantengo porque permite avisar de los errores al momento, sin esperar al servidor, y la API vuelve a validar igualmente.
- `BotonCancelar`: llama al `DELETE`, refresca la página con `router.refresh()` y muestra un aviso si falla.
- Los `error.jsx` (el general, el de la ficha de obra y el de las exposiciones): Next exige que sean de cliente.

Uso `<img>` en lugar de `next/image` porque ese componente queda fuera del temario de la unidad, y las imágenes de Cleveland requerirían configurar dominios externos.

## Autopsia

### 1. Dónde guardar las reservas

**Problema:** la API y la página de "Mis reservas" tenían que ver los mismos datos.
**Alternativa descartada:** un `const reservas = []` en un módulo. El temario explica que Next empaqueta por separado las páginas y los Route Handlers, así que cada uno tendría su propia copia y lo creado por la API no aparecería en la página.
**Decisión:** guardar el array en `globalThis`. Además, en "Mis reservas" uso `force-dynamic` para que no se genere una sola vez en el build con la lista vacía. Esta persistencia es temporal: se pierde al reiniciar el servidor, y en Vercel cada instancia tiene su propia memoria, así que las reservas pueden no aparecer entre peticiones. En una aplicación real usaría una base de datos. La página de Mis reservas lee el almacén directamente en lugar de hacer fetch a /api/reservas: es un Server Component que se ejecuta en el mismo servidor, así que llamar a mi propia API sería una petición HTTP innecesaria. La API la uso desde el cliente (el formulario y el botón de cancelar), que es quien no puede leer el almacén.

### 2. El buscador de la colección sin `'use client'`

**Alternativa descartada:** un buscador con `useState` que actualizase la lista en el cliente.
**Decisión:** un `<form method="get">` normal. Al enviarlo, la URL cambia a `/coleccion?busqueda=...`, y la página de servidor lee `searchParams` y vuelve a pedir las obras. Así la colección entera sigue siendo de servidor y funciona sin JavaScript en el navegador.

### 3. Un 404 real en las rutas dinámicas

**Problema:** con `loading.jsx` en `coleccion/`, la respuesta de `/coleccion/99999` empezaba a enviarse con estado 200 antes de que `notFound()` se ejecutara. Se veía mi página de "no encontrada", pero el estado HTTP no era 404.
**Decisión:** mover el listado y su `loading.jsx` al grupo de rutas `coleccion/(listado)/`. La URL sigue siendo `/coleccion`, y la ficha devuelve un 404 de verdad. En las exposiciones uso `dynamicParams = false`: como todas se prerenderizan con `generateStaticParams`, cualquier slug que no esté en la lista da 404 directamente.

### 4. Modo oscuro sin `dark:`

**Alternativa descartada:** un botón para cambiar de modo, porque habría necesitado un componente de cliente más y guardar la elección en `localStorage`.
**Decisión:** los colores del `@theme` tienen nombres según su función (`fondo`, `superficie`, `acento`...), y en modo oscuro solo cambio el valor de esas variables con `prefers-color-scheme`. Así no hay ninguna clase `dark:` en el código, y todos los componentes se adaptan solos.

## Tests

Uso Vitest para probar el esquema de validación de las reservas (`datos/esquemaReserva.js`), porque es una función pura y es la pieza que comparten el formulario y la API.

Los tests están en `datos/esquemaReserva.test.js` y comprueban que una reserva válida se acepta, y que se rechazan los casos límite: nombre demasiado corto, email sin formato válido, 0 entradas, más de 10 entradas, ninguna exposición, una exposición que no existe y la fecha vacía. En los casos con mensaje propio, también comprueban que el mensaje es el correcto.

## Uso de IA

Hice el proyecto a mano, usando Claude como consultora. Le pedía que me explicara qué tenía que escribir en cada parte, sin darme el código hecho. Yo escribía el código y se lo pasaba para que lo revisara, y corregía lo que me señalaba. El código lo escribí yo, salvo tres cosas que me dio directamente: el archivo `postcss.config.mjs` (configuración fija), el array de datos de las exposiciones y una línea del `filter` de las casillas del formulario.

Decisiones que tomé yo, descartando propuestas de la IA:

- Quité el enlace "reservar visita para ver esta obra" en las fichas, porque no todas las obras están en una exposición.
- Puse las flechas del carrusel sobre la imagen para que se vea entero sin hacer scroll.