
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const productGrid = document.getElementById("productGrid");
const accessoryGrid = document.getElementById("accessoryGrid");
const productCount = document.getElementById("productCount");

function crearTarjeta(producto, esAccesorio = false) {
        const card = document.createElement("div");
        card.classList.add("product-card", "tarjeta");
        card.id = producto.id;
        const visual = esAccesorio
            ? `<div class="accesorio-icono" aria-hidden="true">${producto.icono}</div>`
            : `<img src="${producto.imagen}" alt="${producto.nombre}" class="product-img" />`;
        const botonDetalle = esAccesorio
            ? ""
            : `<a href="detalle.html?modelo=${encodeURIComponent(producto.id)}" class="boton boton-secundario">Ver detalles</a>`;
        const bloquePrecio = esAccesorio
            ? `<p class="tarjeta-precio">${producto.precio}</p>`
            : `<div class="precio-oferta">
                    <s>${formatoPrecio(producto)}</s>
                    <strong>${formatoPrecio(producto, precioConDescuento(producto))}</strong>
               </div>
               <span class="etiqueta-descuento">🎄 -10% con NAVIDAD10</span>
               <p class="cuotas-info">💳 6 cuotas de ${formatoPrecio(producto, Math.round(precioConDescuento(producto) / 6))} sin intereses</p>`;
        card.innerHTML = `
            <span class="tarjeta-icono">${producto.icono}</span>
            ${visual}
            <h3 class="product-name">${producto.nombre}</h3>
            ${bloquePrecio}
            <p class="descripcion-tarjeta">${producto.descripcion}</p>
            <div class="acciones-producto">
                ${botonDetalle}
                <button type="button" class="boton agregar-carrito" data-producto-id="${producto.id}">Agregar al carrito</button>
            </div>
        `;
        return card;
}

function dibujarGrupo(lista, contenedor, esAccesorio, tipo) {
    contenedor.innerHTML = "";
    if (lista.length === 0) {
        contenedor.innerHTML = `<p class="sin-resultados">No se encontraron ${tipo}.</p>`;
        return;
    }
    lista.forEach(producto => contenedor.appendChild(crearTarjeta(producto, esAccesorio)));
}


function actualizarCatalogo() {
    const searchTerm = searchInput.value.trim().toLocaleLowerCase("es");
    const filtrados = productos.filter(producto =>
        producto.nombre.toLocaleLowerCase("es").includes(searchTerm)
    );
    const accesoriosFiltrados = accesorios.filter(producto =>
        producto.nombre.toLocaleLowerCase("es").includes(searchTerm)
    );

    const orden = sortSelect.value;
    if (orden === "nombre-asc") {
        filtrados.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
    } else if (orden === "precio-asc") {
        filtrados.sort((a, b) => a.precioNumerico - b.precioNumerico);
    } else if (orden === "precio-desc") {
        filtrados.sort((a, b) => b.precioNumerico - a.precioNumerico);
    }
    if (orden === "nombre-asc") {
        accesoriosFiltrados.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
    } else if (orden === "precio-asc") {
        accesoriosFiltrados.sort((a, b) => a.precioNumerico - b.precioNumerico);
    } else if (orden === "precio-desc") {
        accesoriosFiltrados.sort((a, b) => b.precioNumerico - a.precioNumerico);
    }

    dibujarGrupo(filtrados, productGrid, false, "iPhones");
    dibujarGrupo(accesoriosFiltrados, accessoryGrid, true, "accesorios");
    productCount.textContent = `${filtrados.length} de ${productos.length} modelos · ${accesoriosFiltrados.length} de ${accesorios.length} accesorios`;
}

actualizarCatalogo();

searchInput.addEventListener("input", actualizarCatalogo);
sortSelect.addEventListener("change", actualizarCatalogo);

