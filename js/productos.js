// Datos de los productos. Para agregar otro modelo, añade un objeto a esta lista.
const productos = [
    {
        id: "iphone-13",
        nombre: "iPhone 13",
        imagen: "imagenes/iphone13.png",
        precio: "S/ 1,699",
        precioNumerico: 1699,
        icono: "🏷️",
        descripcion: "Un clásico vigente: rendimiento sólido del chip A15 Bionic a un precio mucho más accesible.",
        especificaciones: {
            "Pantalla": '6.1" Super Retina XDR (60 Hz)',
            "Chip": "A15 Bionic",
            "Cámara": "Doble cámara 12 MP (gran angular + ultra gran angular)",
            "Batería": "3,227 mAh, carga rápida de 20 W",
            "Almacenamiento": "128 GB / 256 GB / 512 GB",
            "Color": "Medianoche, Azul, Rosa, Blanco Estelar, Rojo, Verde"
        }
    },
    {
        id: "iphone-se",
        nombre: "iPhone SE (3ra generación)",
        imagen: "imagenes/se.webp",
        precio: "S/ 1,899",
        precioNumerico: 1899,
        icono: "💸",
        descripcion: "La opción más accesible del catálogo, con el chip A15 Bionic y un diseño compacto.",
        especificaciones: {
            "Pantalla": '4.7" Retina HD',
            "Chip": "A15 Bionic",
            "Cámara": "12 MP simple",
            "Batería": "Hasta 15 horas de video",
            "Almacenamiento": "64 GB / 128 GB / 256 GB",
            "Color": "Blanco, Negro, Rojo"
        }
    },
    {
        id: "iphone-14",
        nombre: "iPhone 14",
        imagen: "imagenes/iphone14.png",
        precio: "S/ 3,299",
        precioNumerico: 3299,
        icono: "⚖️",
        descripcion: "Equilibrio entre precio y prestaciones, con sistema de doble cámara y Modo Acción.",
        especificaciones: {
            "Pantalla": '6.1" Super Retina XDR',
            "Chip": "A15 Bionic (5 núcleos GPU)",
            "Cámara": "Doble cámara de 12 MP",
            "Batería": "Hasta 20 horas de video",
            "Almacenamiento": "128 GB / 256 GB / 512 GB",
            "Color": "Medianoche, Azul, Blanco estelar, Rojo, Púrpura"
        }
    },
    {
        id: "iphone-15",
        nombre: "iPhone 15",
        imagen: "imagenes/iphone15.png",
        precio: "S/ 3,999",
        precioNumerico: 3999,
        icono: "⭐",
        descripcion: "Incorpora el puerto USB-C, Dynamic Island y una cámara principal de 48 MP.",
        especificaciones: {
            "Pantalla": '6.1" Super Retina XDR con Dynamic Island',
            "Chip": "A16 Bionic",
            "Cámara": "Principal 48 MP + Ultra Angular 12 MP",
            "Batería": "Hasta 20 horas de video",
            "Almacenamiento": "128 GB / 256 GB / 512 GB",
            "Color": "Negro, Azul, Verde, Amarillo, Rosa"
        }
    },
    {
        id: "iphone-15-pro",
        nombre: "iPhone 15 Pro",
        imagen: "imagenes/iphone15pro.webp",
        precio: "S/ 5,499",
        precioNumerico: 5499,
        icono: "🏆",
        descripcion: "El modelo tope de gama, con estructura de titanio, botón de Acción y chip A17 Pro.",
        especificaciones: {
            "Pantalla": '6.1" Super Retina XDR ProMotion 120Hz',
            "Chip": "A17 Pro",
            "Cámara": "Triple cámara 48 MP + zoom óptico 3x",
            "Batería": "Hasta 23 horas de video",
            "Almacenamiento": "128 GB / 256 GB / 512 GB / 1 TB",
            "Color": "Titanio Natural, Azul, Blanco, Negro"
        }
    },
    {
        id: "iphone-17",
        nombre: "iPhone 17",
        imagen: "imagenes/iphone17.jpg",
        precio: "S/ 4,599",
        precioNumerico: 4599,
        icono: "🆕",
        descripcion: "La generación más reciente: por fin con pantalla ProMotion de 120 Hz en el modelo estándar y el nuevo chip A19.",
        especificaciones: {
            "Pantalla": '6.3" Super Retina XDR, ProMotion 120 Hz',
            "Chip": "A19",
            "Cámara": 'Doble cámara "Fusion" 48 MP + 48 MP ultra gran angular',
            "Batería": "3,692 mAh, hasta 30 horas de video",
            "Almacenamiento": "256 GB / 512 GB",
            "Color": "Negro, Blanco, Azul, Verde Salvia, Lavanda"
        }
    }
];

const descuentoNavidad = 0.10;

function precioConDescuento(producto) {
    return Math.round(producto.precioNumerico * (1 - descuentoNavidad));
}

function formatoPrecio(producto, precio = producto.precioNumerico) {
    return `S/ ${precio.toLocaleString("en-US")}`;
}

// Accesorios que se muestran junto a los iPhones en el catálogo.
const accesorios = [
    { id: "audifonos-inalambricos", nombre: "Audífonos inalámbricos", precio: "S/ 89.00", precioNumerico: 89, icono: "🎧", descripcion: "Audífonos inalámbricos para disfrutar tu música." },
    { id: "audifonos-cable", nombre: "Audífonos con cable", precio: "S/ 35.00", precioNumerico: 35, icono: "🎧", descripcion: "Audífonos con cable para el uso diario." },
    { id: "cargador-usbc-20w", nombre: "Cargador USB-C 20W", precio: "S/ 79.00", precioNumerico: 79, icono: "🔌", descripcion: "Cargador USB-C de 20 W para carga rápida." },
    { id: "cable-usbc", nombre: "Cable USB-C", precio: "S/ 29.00", precioNumerico: 29, icono: "🔋", descripcion: "Cable USB-C para cargar y conectar tus dispositivos." }
];
