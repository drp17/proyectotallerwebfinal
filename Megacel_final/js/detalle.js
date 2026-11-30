const contenedorDetalle = document.getElementById("detalleProducto");
const parametrosDetalle = new URLSearchParams(window.location.search);
const idProducto = parametrosDetalle.get("modelo");
const producto = productos.find(item => item.id === idProducto);

if (!producto) {
    contenedorDetalle.innerHTML = `
        <div class="producto-info">
            <h2>Modelo no encontrado</h2>
            <p>El modelo que buscas no existe en nuestro catálogo.</p>
            <a href="productos.html" class="boton">Volver al catálogo</a>
        </div>`;
} else {
    document.title = `MegaCel - ${producto.nombre}`;
    const filas = Object.entries(producto.especificaciones)
        .map(([nombre, valor]) => `<tr><th>${nombre}</th><td>${valor}</td></tr>`)
        .join("");

    contenedorDetalle.innerHTML = `
        <div class="producto-grid">
            <div class="producto-imagen">
                <img src="${producto.imagen}" alt="${producto.nombre}">
            </div>
            <div class="producto-info">
                <span class="tarjeta-icono-inline">${producto.icono}</span>
                <h3>${producto.nombre}</h3>
                <p class="tarjeta-precio">${producto.precio}</p>
                <p>${producto.descripcion}</p>
                <a href="contacto.html" class="boton">Consultar</a>
            </div>
        </div>
        <div class="tabla-responsive">
            <table class="tabla-comparativa">
                <caption>Especificaciones técnicas - ${producto.nombre}</caption>
                <tbody>${filas}</tbody>
            </table>
        </div>`;
}
