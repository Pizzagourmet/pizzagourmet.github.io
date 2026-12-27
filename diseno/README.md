# Rama `diseno` — rediseño visual (Codex)

Esta rama es SOLO para diseño. Lo que está en `main` es lo que usan las sedes y los clientes en vivo: no fusionar sin revisión.

## Panel «Pedidos web» (`diseno/panel-pedidos/index.html`)
- Copia del panel que hoy vive dentro del Worker de Cloudflare `pizzerito` (copia del 26 dic 2026).
- Funciona solo, con **datos de prueba** (clientes, pedidos y celulares inventados). No se conecta al servidor real: el bloque `MODO DISEÑO` al inicio responde a todas las llamadas.
- Para verlo: abrir el archivo en el navegador (doble clic).

## Reglas para el diseño
1. Cambiar solo HTML, CSS, imágenes y textos visibles.
2. No cambiar los nombres de funciones, los `id` de los elementos ni las llamadas `fetch(...)`: de eso depende la lógica (Claude la mantiene).
3. No borrar ni editar el bloque `MODO DISEÑO`; al pasar a producción se quita.
4. No poner claves, tokens ni datos reales de clientes en este repositorio (es público).
5. Colores de marca: negro, amarillo fuerte (#FFD200), blanco y grises.
