const inventario = [...productos, ...accesorios];
const claveCarrito = "megacel-carrito-v1";
const contenidoCarrito = document.getElementById("cartContent");
const totalCarrito = document.getElementById("cartTotal");
const panelCarrito = document.getElementById("cartPanel");
const botonCarrito = document.getElementById("cartToggle");
const insigniaCarrito = document.getElementById("cartBadge");
const carrito = cargarCarrito();

function abrirCarrito() {
    panelCarrito.inert = false;
    panelCarrito.setAttribute("aria-hidden", "false");
    document.getElementById("cartOverlay").classList.add("visible");
    document.body.classList.add("carrito-abierto");
    botonCarrito.setAttribute("aria-expanded", "true");
    document.getElementById("cartClose").focus();
}

function cerrarCarrito() {
    panelCarrito.setAttribute("aria-hidden", "true");
    panelCarrito.inert = true;
    document.getElementById("cartOverlay").classList.remove("visible");
    document.body.classList.remove("carrito-abierto");
    botonCarrito.setAttribute("aria-expanded", "false");
    botonCarrito.focus();
}

botonCarrito.addEventListener("click", abrirCarrito);
document.getElementById("cartClose").addEventListener("click", cerrarCarrito);
document.getElementById("cartOverlay").addEventListener("click", cerrarCarrito);
document.addEventListener("keydown", evento => {
    if (botonCarrito.getAttribute("aria-expanded") !== "true") return;
    if (evento.key === "Escape") {
        cerrarCarrito();
        return;
    }
    if (evento.key === "Tab") {
        const controles = panelCarrito.querySelectorAll("button:not([disabled]), a[href], [tabindex='0']");
        const primero = controles[0];
        const ultimo = controles[controles.length - 1];
        if (evento.shiftKey && document.activeElement === primero) {
            evento.preventDefault();
            ultimo.focus();
        } else if (!evento.shiftKey && document.activeElement === ultimo) {
            evento.preventDefault();
            primero.focus();
        }
    }
});

function cargarCarrito() {
    try {
        const guardado = JSON.parse(localStorage.getItem(claveCarrito) || "[]");
        if (!Array.isArray(guardado)) return [];
        return guardado.filter(item =>
            inventario.some(producto => producto.id === item.id) &&
            Number.isInteger(item.cantidad) && item.cantidad > 0
        );
    } catch {
        return [];
    }
}

function guardarCarrito() {
    localStorage.setItem(claveCarrito, JSON.stringify(carrito));
}

function formatoDinero(monto) {
    return `S/ ${monto.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function mostrarCarrito() {
    insigniaCarrito.textContent = carrito.reduce((total, item) => total + item.cantidad, 0);
    botonCarrito.setAttribute("aria-label", `Abrir carrito, ${insigniaCarrito.textContent} productos`);
    contenidoCarrito.replaceChildren();
    if (carrito.length === 0) {
        const vacio = document.createElement("p");
        vacio.className = "carrito-vacio";
        vacio.textContent = "Tu carrito está vacío. Agrega un iPhone o accesorio para empezar.";
        contenidoCarrito.appendChild(vacio);
        totalCarrito.textContent = formatoDinero(0);
        guardarCarrito();
        return;
    }

    let total = 0;
    carrito.forEach(item => {
        const producto = inventario.find(actual => actual.id === item.id);
        if (!producto) return;
        const precioUnidad = producto.especificaciones ? precioConDescuento(producto) : producto.precioNumerico;
        const subtotal = precioUnidad * item.cantidad;
        total += subtotal;

        const fila = document.createElement("article");
        fila.className = "fila-carrito";

        const informacion = document.createElement("div");
        informacion.className = "info-carrito";
        const nombre = document.createElement("h3");
        nombre.textContent = producto.nombre;
        const precio = document.createElement("p");
        precio.textContent = `${formatoDinero(precioUnidad)} c/u${producto.especificaciones ? " (10% descuento NAVIDAD10)" : ""} · Subtotal: ${formatoDinero(subtotal)}`;
        informacion.append(nombre, precio);

        const controles = document.createElement("div");
        controles.className = "controles-carrito";
        const restar = crearBotonCantidad("−", "restar", producto.id, `Quitar una unidad de ${producto.nombre}`);
        const cantidad = document.createElement("span");
        cantidad.className = "cantidad-carrito";
        cantidad.textContent = item.cantidad;
        const sumar = crearBotonCantidad("+", "sumar", producto.id, `Agregar una unidad de ${producto.nombre}`);
        const quitar = document.createElement("button");
        quitar.type = "button";
        quitar.className = "quitar-producto";
        quitar.dataset.accionCarrito = "quitar";
        quitar.dataset.productoId = producto.id;
        quitar.textContent = "Quitar";
        controles.append(restar, cantidad, sumar, quitar);
        fila.append(informacion, controles);
        contenidoCarrito.appendChild(fila);
    });

    totalCarrito.textContent = formatoDinero(total);
    guardarCarrito();
}

function crearBotonCantidad(texto, accion, id, etiqueta) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "boton-cantidad";
    boton.dataset.accionCarrito = accion;
    boton.dataset.productoId = id;
    boton.setAttribute("aria-label", etiqueta);
    boton.textContent = texto;
    return boton;
}

document.addEventListener("click", evento => {
    const boton = evento.target.closest("button");
    if (!boton) return;

    if (boton.classList.contains("agregar-carrito")) {
        const id = boton.dataset.productoId;
        const item = carrito.find(actual => actual.id === id);
        if (item) item.cantidad += 1;
        else carrito.push({ id, cantidad: 1 });
        mostrarCarrito();
        return;
    }

    const accion = boton.dataset.accionCarrito;
    if (accion) {
        const indice = carrito.findIndex(item => item.id === boton.dataset.productoId);
        if (indice < 0) return;
        if (accion === "sumar") carrito[indice].cantidad += 1;
        if (accion === "restar") {
            carrito[indice].cantidad -= 1;
            if (carrito[indice].cantidad <= 0) carrito.splice(indice, 1);
        }
        if (accion === "quitar") carrito.splice(indice, 1);
        mostrarCarrito();
    }
});

document.getElementById("clearCart").addEventListener("click", () => {
    if (carrito.length === 0) return;
    carrito.length = 0;
    mostrarCarrito();
});

document.getElementById("checkoutCart").addEventListener("click", () => {
    if (carrito.length === 0) {
        alert("Agrega al menos un producto antes de continuar.");
        return;
    }
    alert(`Tu total de demostración es ${totalCarrito.textContent}. No se procesó ningún pago ni pedido.`);
});

mostrarCarrito();
