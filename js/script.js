/* ==========================================================================
   TechLab Store - script.js
   Interactividad del sitio:
   01. Configuración y utilidades
   02. Consumo de la API REST con Fetch (productos)
   03. Renderizado dinámico de tarjetas (cards)
   04. Carrito de compras (agregar, cantidades, eliminar, total, localStorage)
   05. Panel lateral del carrito (abrir / cerrar / teclado)
   06. Catálogo: filtros, búsqueda y orden
   07. Formulario de contacto (validación + Formspree)
   08. Newsletter (validación)
   09. Menú de navegación móvil (botón hamburguesa)
   10. Página de detalle de producto
   11. Inicialización
   ========================================================================== */

'use strict';

/* --- 01. Configuración y utilidades --- */

// API REST pública de productos (https://dummyjson.com/docs/products)
const API_URL = 'https://dummyjson.com/products/category/';
const CAMPOS_API = 'id,title,brand,price,thumbnail,category,discountPercentage,rating,stock';

// Categorías de la API que muestra la tienda y su nombre en español
const CATEGORIAS = {
    laptops: 'Laptops',
    smartphones: 'Smartphones',
    tablets: 'Tablets',
    'mobile-accessories': 'Accesorios'
};

// Clave usada para guardar el carrito en localStorage
const CLAVE_CARRITO = 'techlab-carrito';
const CANTIDAD_MAXIMA = 99;

// Formato de moneda (los precios de la API están en dólares)
const formatoPrecio = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'USD' });
const formatearPrecio = (valor) => formatoPrecio.format(valor);

// Evita que texto proveniente de la API se interprete como HTML
function escaparHTML(texto) {
    const div = document.createElement('div');
    div.textContent = String(texto ?? '');
    return div.innerHTML;
}

// Muestra un mensaje emergente (toast) al usuario
function mostrarMensaje(texto, tipo = 'exito') {
    const contenedor = document.getElementById('toast-contenedor');
    if (!contenedor) return;

    const toast = document.createElement('div');
    toast.className = `toast toast--${tipo}`;
    const icono = tipo === 'error' ? 'fa-circle-exclamation' : 'fa-circle-check';
    toast.innerHTML = `<i class="fa-solid ${icono}" aria-hidden="true"></i><span>${escaparHTML(texto)}</span>`;
    contenedor.appendChild(toast);

    // Se elimina automáticamente luego de unos segundos
    setTimeout(() => {
        toast.classList.add('toast--saliendo');
        toast.addEventListener('animationend', () => toast.remove(), { once: true });
    }, 2800);
}


/* --- 02. Consumo de la API REST con Fetch --- */

let productos = []; // Catálogo completo descargado de la API

// Pide en paralelo cada categoría a la API y une los resultados en un solo arreglo
async function obtenerProductos() {
    const pedidos = Object.keys(CATEGORIAS).map(async (categoria) => {
        const respuesta = await fetch(`${API_URL}${categoria}?limit=0&select=${CAMPOS_API}`);
        if (!respuesta.ok) {
            throw new Error(`La API respondió con el estado ${respuesta.status}`);
        }
        const datos = await respuesta.json();
        return datos.products;
    });

    const resultados = await Promise.all(pedidos);
    return resultados.flat();
}

// Busca un producto por id dentro del catálogo descargado
const buscarProducto = (id) => productos.find((producto) => producto.id === id);


/* --- 03. Renderizado dinámico de tarjetas (cards) --- */

// Ícono de bolsa original del sitio (el mismo del header) para el botón "agregar al carrito"
const ICONO_CARRITO = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M9.99995 13.25C9.58573 13.25 9.24995 13.5858 9.24995 14C9.24995 14.4142 9.58573 14.75 9.99995 14.75H13.9999C14.4142 14.75 14.7499 14.4142 14.7499 14C14.7499 13.5858 14.4142 13.25 13.9999 13.25H9.99995Z" fill="currentColor"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M14.6645 2.32919C15.035 2.14395 15.4855 2.29412 15.6708 2.6646L17.4841 6.2912C17.9116 6.31294 18.3015 6.34614 18.6548 6.39687C19.7105 6.54845 20.5843 6.87432 21.2053 7.64247C21.8263 8.41062 21.9618 9.33329 21.8888 10.3973C21.8181 11.4285 21.5394 12.7289 21.191 14.3545L20.7396 16.4612C20.5047 17.5577 20.3141 18.4471 20.0743 19.1419C19.8244 19.866 19.4949 20.4614 18.9323 20.9163C18.3696 21.3711 17.7184 21.5685 16.958 21.6611C16.2284 21.75 15.3188 21.75 14.1974 21.75H9.80252C8.6812 21.75 7.77159 21.75 7.04196 21.6611C6.28159 21.5685 5.63033 21.3711 5.06769 20.9163C4.50505 20.4614 4.17561 19.866 3.92569 19.1419C3.68586 18.4471 3.49529 17.5577 3.26035 16.4612L2.80893 14.3546C2.46055 12.7289 2.18188 11.4285 2.11115 10.3973C2.03816 9.33329 2.17371 8.41062 2.7947 7.64247C3.41568 6.87432 4.28947 6.54845 5.34519 6.39687C5.69846 6.34615 6.08832 6.31294 6.51583 6.2912L8.32913 2.6646C8.51437 2.29412 8.96487 2.14395 9.33536 2.32919C9.70584 2.51443 9.85601 2.96494 9.67077 3.33542L8.21244 6.25207C8.576 6.25 8.95865 6.25001 9.36076 6.25001H14.6392C15.0412 6.25001 15.424 6.25 15.7875 6.25207L14.3291 3.33542C14.1439 2.96494 14.2941 2.51443 14.6645 2.32919ZM5.73206 7.85873L5.32913 8.6646C5.14388 9.03509 5.29405 9.48559 5.66454 9.67083C6.03502 9.85607 6.48553 9.70591 6.67077 9.33542L7.45802 7.76092C8.02842 7.75035 8.67786 7.75001 9.42191 7.75001H14.5781C15.3221 7.75001 15.9715 7.75035 16.5419 7.76092L17.3291 9.33542C17.5144 9.70591 17.9649 9.85607 18.3354 9.67083C18.7058 9.48559 18.856 9.03509 18.6708 8.6646L18.2678 7.85872C18.327 7.86588 18.3849 7.87351 18.4416 7.88164C19.3255 8.00855 19.7592 8.23967 20.0388 8.58549C20.3136 8.92548 20.4488 9.38794 20.3953 10.25H3.60471C3.55112 9.38794 3.68634 8.92548 3.9612 8.58549C4.24076 8.23967 4.67449 8.00855 5.55837 7.88164C5.61501 7.87351 5.67289 7.86588 5.73206 7.85873ZM4.28844 14.1C4.09145 13.1807 3.92663 12.409 3.80694 11.75H20.193C20.0733 12.409 19.9085 13.1807 19.7115 14.1L19.2829 16.1C19.0355 17.2546 18.8629 18.0541 18.6564 18.6525C18.4565 19.2314 18.2517 19.5376 17.9893 19.7498C17.7268 19.9619 17.3845 20.0981 16.7766 20.1721C16.1482 20.2487 15.3302 20.25 14.1495 20.25H9.85048C8.66972 20.25 7.85175 20.2487 7.22341 20.1721C6.61545 20.0981 6.27314 19.9619 6.01071 19.7498C5.74827 19.5376 5.54343 19.2314 5.3436 18.6525C5.13707 18.0541 4.96442 17.2546 4.71701 16.1L4.28844 14.1Z" fill="currentColor"/>
</svg>`;

// Ruta a la página de detalle: desde index.html está dentro de "pages/", desde las subpáginas es relativa
function urlProducto(id) {
    const enSubcarpeta = location.pathname.includes('/pages/');
    return `${enSubcarpeta ? '' : 'pages/'}producto.html?id=${id}`;
}

// Construye una tarjeta de producto con imagen, título, precio y botón de compra
function crearCardProducto(producto) {
    const card = document.createElement('article');
    card.className = 'producto-card';
    card.dataset.categoria = producto.category;

    const titulo = escaparHTML(producto.title);
    const descuento = Math.round(producto.discountPercentage);
    const precioAnterior = producto.price / (1 - producto.discountPercentage / 100);
    const categoria = CATEGORIAS[producto.category] ?? producto.category;
    const urlDetalle = urlProducto(producto.id);

    // La imagen y el título llevan a la página de detalle del producto.
    // La imagen se saca del orden de tabulación para no repetir el mismo enlace dos veces.
    card.innerHTML = `
        <a href="${urlDetalle}" class="producto-card__imagen-contenedor" tabindex="-1" aria-hidden="true">
            <img src="${escaparHTML(producto.thumbnail)}" alt="" class="producto-card__imagen"
                loading="lazy" width="300" height="300">
        </a>
        <div class="producto-card__cuerpo">
            <span class="producto-card__categoria">${escaparHTML(categoria)}</span>
            <h3 class="producto-card__titulo">
                <a href="${urlDetalle}" class="producto-card__enlace">${titulo}</a>
            </h3>
            <span class="producto-card__rating" aria-label="Calificación ${producto.rating.toFixed(1)} de 5">
                <i class="fa-solid fa-star" aria-hidden="true"></i> ${producto.rating.toFixed(1)}
            </span>
            <div class="producto-card__precio-fila">
                <div class="producto-card__precio-bloque">
                    ${descuento > 0 ? `<span class="producto-card__precio-antes"><span class="sr-only">Antes: </span>${formatearPrecio(precioAnterior)}</span>` : ''}
                    <span class="producto-card__precio-ahora"><span class="sr-only">Precio: </span>${formatearPrecio(producto.price)}</span>
                </div>
                <button type="button" class="btn btn--carrito" data-agregar="${producto.id}"
                    aria-label="Agregar ${titulo} al carrito">
                    ${ICONO_CARRITO}
                </button>
            </div>
        </div>`;
    return card;
}

// Dibuja una lista de productos dentro de un contenedor
function renderizarProductos(contenedor, lista) {
    contenedor.innerHTML = '';
    contenedor.setAttribute('aria-busy', 'false');

    if (lista.length === 0) {
        contenedor.innerHTML = '<p class="estado-carga">No encontramos productos que coincidan con tu búsqueda.</p>';
        return;
    }

    // DocumentFragment: se insertan todas las tarjetas en el DOM de una sola vez
    const fragmento = document.createDocumentFragment();
    lista.forEach((producto) => fragmento.appendChild(crearCardProducto(producto)));
    contenedor.appendChild(fragmento);
}

// Muestra un mensaje de error con botón para reintentar la carga
function mostrarErrorCarga(contenedor) {
    contenedor.setAttribute('aria-busy', 'false');
    contenedor.innerHTML = `
        <div class="estado-error" role="alert">
            <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
            <p>No pudimos cargar los productos. Revisá tu conexión e intentá nuevamente.</p>
            <button type="button" class="btn btn--secundario" data-reintentar>Reintentar</button>
        </div>`;
}


/* --- 04. Carrito de compras --- */

// Lee el carrito guardado; si no existe o está dañado, empieza vacío
function cargarCarrito() {
    try {
        const guardado = JSON.parse(localStorage.getItem(CLAVE_CARRITO));
        return Array.isArray(guardado) ? guardado : [];
    } catch {
        return [];
    }
}

let carrito = cargarCarrito();

function guardarCarrito() {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
}

const cantidadTotal = () => carrito.reduce((total, item) => total + item.cantidad, 0);
const importeTotal = () => carrito.reduce((total, item) => total + item.precio * item.cantidad, 0);

function agregarAlCarrito(id, cantidad = 1) {
    const producto = buscarProducto(id);
    if (!producto) return;

    const item = carrito.find((elemento) => elemento.id === id);
    if (item) {
        if (item.cantidad >= CANTIDAD_MAXIMA) {
            mostrarMensaje(`Alcanzaste el máximo de ${CANTIDAD_MAXIMA} unidades.`, 'error');
            return;
        }
        item.cantidad = Math.min(item.cantidad + cantidad, CANTIDAD_MAXIMA);
    } else {
        // Se guarda solo lo necesario para mostrar el carrito en cualquier página
        carrito.push({
            id: producto.id,
            titulo: producto.title,
            precio: producto.price,
            imagen: producto.thumbnail,
            cantidad: Math.min(cantidad, CANTIDAD_MAXIMA)
        });
    }

    actualizarCarrito();
    animarContador();
    mostrarMensaje(cantidad > 1
        ? `Se agregaron ${cantidad} unidades de "${producto.title}" al carrito.`
        : `"${producto.title}" se agregó al carrito.`);
}

function cambiarCantidad(id, nuevaCantidad) {
    const item = carrito.find((elemento) => elemento.id === id);
    if (!item) return;

    const cantidad = Number.parseInt(nuevaCantidad, 10);
    item.cantidad = Number.isNaN(cantidad) ? item.cantidad : Math.min(Math.max(cantidad, 1), CANTIDAD_MAXIMA);
    actualizarCarrito();
}

function eliminarDelCarrito(id) {
    const item = carrito.find((elemento) => elemento.id === id);
    carrito = carrito.filter((elemento) => elemento.id !== id);
    actualizarCarrito();
    if (item) mostrarMensaje(`"${item.titulo}" se eliminó del carrito.`);
}

function vaciarCarrito() {
    if (carrito.length === 0) return;
    if (!confirm('¿Querés vaciar el carrito?')) return;
    carrito = [];
    actualizarCarrito();
    mostrarMensaje('El carrito se vació.');
}

// Simula la compra: genera un número de pedido, muestra el resumen y vacía el carrito
function finalizarCompra() {
    if (carrito.length === 0) return;

    const pedido = {
        numero: Math.floor(100000 + Math.random() * 900000),
        unidades: cantidadTotal(),
        total: importeTotal()
    };

    carrito = [];
    actualizarCarrito();

    const lista = document.getElementById('carrito-lista');
    lista.innerHTML = `
        <li class="carrito__exito" tabindex="-1">
            <i class="fa-solid fa-circle-check" aria-hidden="true"></i>
            <h3>¡Gracias por tu compra!</h3>
            <p>Pedido <strong>#${pedido.numero}</strong></p>
            <p>${pedido.unidades} ${pedido.unidades === 1 ? 'producto' : 'productos'} por un total de
                <strong>${formatearPrecio(pedido.total)}</strong>.</p>
            <p class="carrito__exito-nota">Esta es una compra simulada: no se realizó ningún cobro.</p>
        </li>`;
    document.getElementById('carrito-vacio').hidden = true;
    lista.querySelector('.carrito__exito').focus();
    mostrarMensaje(`Compra confirmada. Pedido #${pedido.numero}.`);
}

// Actualiza contador, lista, total y guarda en localStorage
function actualizarCarrito() {
    guardarCarrito();
    renderizarCarrito();
}

function renderizarCarrito() {
    const unidades = cantidadTotal();

    // Contador del header (en todas las páginas)
    const contador = document.getElementById('carrito-contador');
    const botonCarrito = document.getElementById('btn-carrito');
    if (contador) {
        contador.textContent = unidades;
        contador.classList.toggle('carrito-contador--visible', unidades > 0);
    }
    if (botonCarrito) {
        botonCarrito.setAttribute('aria-label',
            `Abrir carrito de compras, ${unidades} ${unidades === 1 ? 'producto' : 'productos'}`);
    }

    const lista = document.getElementById('carrito-lista');
    if (!lista) return;

    // Recordar qué control tenía el foco para devolverlo después de redibujar
    const activo = document.activeElement;
    const focoPrevio = lista.contains(activo)
        ? { id: activo.dataset.id, accion: activo.dataset.accion }
        : null;

    lista.innerHTML = carrito.map((item) => {
        const titulo = escaparHTML(item.titulo);
        return `
        <li class="carrito-item">
            <img src="${escaparHTML(item.imagen)}" alt="" class="carrito-item__imagen" width="72" height="72" loading="lazy">
            <div class="carrito-item__info">
                <h3 class="carrito-item__titulo">${titulo}</h3>
                <span class="carrito-item__precio">${formatearPrecio(item.precio)} c/u</span>
                <div class="carrito-item__cantidad">
                    <button type="button" class="carrito-item__btn" data-accion="restar" data-id="${item.id}"
                        aria-label="Quitar una unidad de ${titulo}" ${item.cantidad <= 1 ? 'disabled' : ''}>
                        <i class="fa-solid fa-minus" aria-hidden="true"></i>
                    </button>
                    <input type="number" class="carrito-item__input" min="1" max="${CANTIDAD_MAXIMA}"
                        value="${item.cantidad}" data-accion="cantidad" data-id="${item.id}"
                        aria-label="Cantidad de ${titulo}">
                    <button type="button" class="carrito-item__btn" data-accion="sumar" data-id="${item.id}"
                        aria-label="Agregar una unidad de ${titulo}" ${item.cantidad >= CANTIDAD_MAXIMA ? 'disabled' : ''}>
                        <i class="fa-solid fa-plus" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
            <div class="carrito-item__lateral">
                <span class="carrito-item__subtotal">${formatearPrecio(item.precio * item.cantidad)}</span>
                <button type="button" class="carrito-item__eliminar" data-accion="eliminar" data-id="${item.id}"
                    aria-label="Eliminar ${titulo} del carrito">
                    <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
                </button>
            </div>
        </li>`;
    }).join('');

    const vacio = carrito.length === 0;
    document.getElementById('carrito-vacio').hidden = !vacio;
    document.getElementById('carrito-cantidad').textContent = unidades;
    document.getElementById('carrito-total').textContent = formatearPrecio(importeTotal());
    document.getElementById('btn-comprar').disabled = vacio;
    document.getElementById('btn-vaciar').disabled = vacio;

    if (focoPrevio) {
        const destino = lista.querySelector(`[data-id="${focoPrevio.id}"][data-accion="${focoPrevio.accion}"]:not(:disabled)`)
            ?? lista.querySelector(`[data-id="${focoPrevio.id}"][data-accion="cantidad"]`);
        (destino ?? document.getElementById('btn-cerrar-carrito')).focus();
    }
}

function animarContador() {
    const contador = document.getElementById('carrito-contador');
    if (!contador) return;
    contador.classList.remove('carrito-contador--pulso');
    void contador.offsetWidth; // reinicia la animación CSS
    contador.classList.add('carrito-contador--pulso');
}


/* --- 05. Panel lateral del carrito --- */

let elementoQueAbrio = null;

function abrirCarrito() {
    const panel = document.getElementById('carrito');
    const overlay = document.getElementById('carrito-overlay');
    elementoQueAbrio = document.activeElement;

    renderizarCarrito();
    panel.hidden = false;
    overlay.hidden = false;
    // Se espera un frame para que la transición CSS se ejecute
    requestAnimationFrame(() => {
        panel.classList.add('carrito--abierto');
        overlay.classList.add('carrito-overlay--visible');
    });
    document.body.classList.add('sin-scroll');
    document.getElementById('btn-carrito').setAttribute('aria-expanded', 'true');
    document.getElementById('btn-cerrar-carrito').focus();
}

function cerrarCarrito() {
    const panel = document.getElementById('carrito');
    const overlay = document.getElementById('carrito-overlay');
    if (panel.hidden) return;

    panel.classList.remove('carrito--abierto');
    overlay.classList.remove('carrito-overlay--visible');
    document.body.classList.remove('sin-scroll');
    document.getElementById('btn-carrito').setAttribute('aria-expanded', 'false');

    setTimeout(() => {
        panel.hidden = true;
        overlay.hidden = true;
    }, 300);

    (elementoQueAbrio ?? document.getElementById('btn-carrito')).focus();
}

// Mantiene el foco del teclado dentro del panel mientras está abierto
function atraparFoco(evento) {
    const panel = document.getElementById('carrito');
    if (evento.key !== 'Tab' || panel.hidden) return;

    const enfocables = [...panel.querySelectorAll('button:not(:disabled), input, [tabindex="-1"]')]
        .filter((elemento) => elemento.offsetParent !== null && elemento.tabIndex >= 0);
    if (enfocables.length === 0) return;

    const primero = enfocables[0];
    const ultimo = enfocables[enfocables.length - 1];
    if (evento.shiftKey && document.activeElement === primero) {
        evento.preventDefault();
        ultimo.focus();
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primero.focus();
    }
}

function iniciarPanelCarrito() {
    const panel = document.getElementById('carrito');
    if (!panel) return;

    document.getElementById('btn-carrito').addEventListener('click', abrirCarrito);
    document.getElementById('btn-cerrar-carrito').addEventListener('click', cerrarCarrito);
    document.getElementById('carrito-overlay').addEventListener('click', cerrarCarrito);
    document.getElementById('btn-comprar').addEventListener('click', finalizarCompra);
    document.getElementById('btn-vaciar').addEventListener('click', vaciarCarrito);

    document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape') cerrarCarrito();
        atraparFoco(evento);
    });

    // Delegación de eventos: un único listener para todos los botones de la lista
    const lista = document.getElementById('carrito-lista');
    lista.addEventListener('click', (evento) => {
        const boton = evento.target.closest('button[data-accion]');
        if (!boton) return;
        const id = Number(boton.dataset.id);
        const item = carrito.find((elemento) => elemento.id === id);
        if (!item) return;

        if (boton.dataset.accion === 'sumar') cambiarCantidad(id, item.cantidad + 1);
        if (boton.dataset.accion === 'restar') cambiarCantidad(id, item.cantidad - 1);
        if (boton.dataset.accion === 'eliminar') eliminarDelCarrito(id);
    });

    // Edición manual de la cantidad desde el input numérico
    lista.addEventListener('change', (evento) => {
        if (evento.target.dataset.accion === 'cantidad') {
            cambiarCantidad(Number(evento.target.dataset.id), evento.target.value);
        }
    });

    // Si el carrito cambia en otra pestaña, se sincroniza
    window.addEventListener('storage', (evento) => {
        if (evento.key === CLAVE_CARRITO) {
            carrito = cargarCarrito();
            renderizarCarrito();
        }
    });
}

// Botones "Agregar" de cualquier tarjeta (delegación sobre el documento)
document.addEventListener('click', (evento) => {
    const boton = evento.target.closest('[data-agregar]');
    if (boton) agregarAlCarrito(Number(boton.dataset.agregar));
});


/* --- 06. Catálogo: filtros, búsqueda y orden --- */

const estadoCatalogo = {
    categoria: 'todos',
    busqueda: '',
    orden: 'relevancia'
};

function productosFiltrados() {
    const texto = estadoCatalogo.busqueda.trim().toLowerCase();

    const lista = productos.filter((producto) => {
        const coincideCategoria = estadoCatalogo.categoria === 'todos' || producto.category === estadoCatalogo.categoria;
        const coincideTexto = !texto
            || producto.title.toLowerCase().includes(texto)
            || (producto.brand ?? '').toLowerCase().includes(texto);
        return coincideCategoria && coincideTexto;
    });

    const comparadores = {
        'precio-asc': (a, b) => a.price - b.price,
        'precio-desc': (a, b) => b.price - a.price,
        rating: (a, b) => b.rating - a.rating,
        descuento: (a, b) => b.discountPercentage - a.discountPercentage
    };
    const comparar = comparadores[estadoCatalogo.orden];
    return comparar ? [...lista].sort(comparar) : lista;
}

function actualizarCatalogo() {
    const contenedor = document.getElementById('lista-catalogo');
    const lista = productosFiltrados();
    renderizarProductos(contenedor, lista);
    document.getElementById('catalogo-resultado').textContent =
        `Mostrando ${lista.length} ${lista.length === 1 ? 'producto' : 'productos'}`;
}

function crearFiltros() {
    const filtros = document.getElementById('filtros');
    const opciones = { todos: 'Todos', ...CATEGORIAS };

    Object.entries(opciones).forEach(([clave, nombre]) => {
        const boton = document.createElement('button');
        boton.type = 'button';
        boton.className = 'filtro-btn';
        boton.textContent = nombre;
        boton.dataset.categoria = clave;
        boton.setAttribute('aria-pressed', String(clave === estadoCatalogo.categoria));
        filtros.appendChild(boton);
    });

    filtros.addEventListener('click', (evento) => {
        const boton = evento.target.closest('.filtro-btn');
        if (!boton) return;
        estadoCatalogo.categoria = boton.dataset.categoria;
        filtros.querySelectorAll('.filtro-btn').forEach((elemento) => {
            elemento.setAttribute('aria-pressed', String(elemento === boton));
        });
        actualizarCatalogo();
    });
}

async function iniciarCatalogo() {
    const contenedor = document.getElementById('lista-catalogo');
    if (!contenedor) return;

    // Permite llegar filtrado desde un enlace: productos.html?categoria=laptops
    const categoriaURL = new URLSearchParams(location.search).get('categoria');
    if (categoriaURL in CATEGORIAS) estadoCatalogo.categoria = categoriaURL;

    crearFiltros();
    document.getElementById('buscador').addEventListener('input', (evento) => {
        estadoCatalogo.busqueda = evento.target.value;
        actualizarCatalogo();
    });
    document.getElementById('orden').addEventListener('change', (evento) => {
        estadoCatalogo.orden = evento.target.value;
        actualizarCatalogo();
    });

    await cargarYMostrar([contenedor], actualizarCatalogo);
}

// Página de inicio: ofertas (mayor descuento) y más vendidos (mejor calificación)
async function iniciarDestacados() {
    const ofertas = document.getElementById('lista-ofertas');
    const destacados = document.getElementById('lista-destacados');
    if (!ofertas && !destacados) return;

    await cargarYMostrar([ofertas, destacados].filter(Boolean), () => {
        const porDescuento = [...productos].sort((a, b) => b.discountPercentage - a.discountPercentage);
        const porRating = [...productos].sort((a, b) => b.rating - a.rating);
        if (ofertas) renderizarProductos(ofertas, porDescuento.slice(0, 4));
        if (destacados) {
            const idsOfertas = new Set(porDescuento.slice(0, 4).map((producto) => producto.id));
            renderizarProductos(destacados, porRating.filter((producto) => !idsOfertas.has(producto.id)).slice(0, 4));
        }
    });
}

// Descarga los productos (una sola vez) y ejecuta el render; maneja errores y reintentos
async function cargarYMostrar(contenedores, render) {
    try {
        if (productos.length === 0) productos = await obtenerProductos();
        render();
    } catch (error) {
        console.error('Error al obtener productos:', error);
        contenedores.forEach(mostrarErrorCarga);
        contenedores.forEach((contenedor) => {
            contenedor.querySelector('[data-reintentar]').addEventListener('click', () => {
                contenedores.forEach((elemento) => {
                    elemento.setAttribute('aria-busy', 'true');
                    elemento.innerHTML = '<p class="estado-carga"><i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i> Reintentando…</p>';
                });
                cargarYMostrar(contenedores, render);
            }, { once: true });
        });
    }
}


/* --- 07. Formulario de contacto (validación + Formspree) --- */

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Reglas de validación: cada una devuelve un mensaje de error o '' si el valor es válido
const reglasContacto = {
    nombre: (valor) => {
        if (!valor) return 'El nombre es obligatorio.';
        if (valor.length < 3) return 'El nombre debe tener al menos 3 caracteres.';
        if (!/^[\p{L}\s'.-]+$/u.test(valor)) return 'El nombre solo puede contener letras y espacios.';
        return '';
    },
    email: (valor) => {
        if (!valor) return 'El correo electrónico es obligatorio.';
        if (!REGEX_EMAIL.test(valor)) return 'Ingresá un correo válido (ej: nombre@dominio.com).';
        return '';
    },
    mensaje: (valor) => {
        if (!valor) return 'El mensaje es obligatorio.';
        if (valor.length < 10) return 'El mensaje debe tener al menos 10 caracteres.';
        return '';
    }
};

// Valida un campo, muestra/oculta su mensaje de error y devuelve si es válido
function validarCampo(campo) {
    const error = reglasContacto[campo.name](campo.value.trim());
    const contenedorError = document.getElementById(`error-${campo.name}`);

    campo.classList.toggle('campo--invalido', Boolean(error));
    campo.classList.toggle('campo--valido', !error);
    campo.setAttribute('aria-invalid', String(Boolean(error)));
    contenedorError.textContent = error;
    return !error;
}

function iniciarFormularioContacto() {
    const formulario = document.getElementById('form-contacto');
    if (!formulario) return;

    const campos = [...formulario.querySelectorAll('input, textarea')];
    const estado = document.getElementById('form-contacto-estado');
    const botonEnviar = document.getElementById('btn-enviar-contacto');

    // Validación en tiempo real: al salir del campo y mientras se corrige un error
    campos.forEach((campo) => {
        campo.addEventListener('blur', () => {
            if (campo.value.trim() !== '') validarCampo(campo);
        });
        campo.addEventListener('input', () => {
            if (campo.classList.contains('campo--invalido')) validarCampo(campo);
        });
    });

    formulario.addEventListener('submit', async (evento) => {
        evento.preventDefault();
        estado.textContent = '';
        estado.className = 'formulario-contacto__estado';

        const resultados = campos.map(validarCampo);
        if (resultados.includes(false)) {
            campos[resultados.indexOf(false)].focus();
            return;
        }

        // Envío asíncrono a Formspree
        const textoOriginal = botonEnviar.innerHTML;
        botonEnviar.disabled = true;
        botonEnviar.innerHTML = '<span>ENVIANDO…</span><i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i>';

        try {
            const respuesta = await fetch(formulario.action, {
                method: 'POST',
                body: new FormData(formulario),
                headers: { Accept: 'application/json' }
            });
            if (!respuesta.ok) throw new Error(`Formspree respondió ${respuesta.status}`);

            const nombre = formulario.nombre.value.trim().split(' ')[0];
            formulario.reset();
            campos.forEach((campo) => {
                campo.classList.remove('campo--valido');
                campo.removeAttribute('aria-invalid');
            });
            estado.textContent = `¡Gracias, ${nombre}! Recibimos tu mensaje y te responderemos pronto.`;
            estado.classList.add('formulario-contacto__estado--exito');
        } catch (error) {
            console.error('Error al enviar el formulario:', error);
            estado.textContent = 'No pudimos enviar tu mensaje. Intentá nuevamente en unos minutos.';
            estado.classList.add('formulario-contacto__estado--error');
        } finally {
            botonEnviar.disabled = false;
            botonEnviar.innerHTML = textoOriginal;
        }
    });
}


/* --- 08. Newsletter (validación) --- */

function iniciarNewsletter() {
    const formulario = document.getElementById('form-newsletter');
    if (!formulario) return;

    const input = document.getElementById('newsletter-email');
    const mensaje = document.getElementById('newsletter-mensaje');

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();
        const email = input.value.trim();
        const valido = REGEX_EMAIL.test(email);

        input.setAttribute('aria-invalid', String(!valido));
        mensaje.classList.toggle('newsletter__mensaje--error', !valido);
        if (!valido) {
            mensaje.textContent = email ? 'Ingresá un correo electrónico válido.' : 'El correo electrónico es obligatorio.';
            input.focus();
            return;
        }
        mensaje.textContent = '¡Listo! Te suscribiste. Usá el código TECHLAB15 en tu primera compra.';
        formulario.reset();
    });
}


/* --- 09. Menú de navegación móvil (botón hamburguesa) --- */

const consultaMovil = window.matchMedia('(max-width: 768px)');

function menuAbierto() {
    return document.getElementById('menu-principal')?.classList.contains('nav--abierto');
}

function abrirMenu() {
    const menu = document.getElementById('menu-principal');
    const overlay = document.getElementById('nav-overlay');

    overlay.hidden = false;
    // Se espera un frame para que el navegador aplique la transición de entrada
    requestAnimationFrame(() => {
        menu.classList.add('nav--abierto');
        overlay.classList.add('nav-overlay--visible');
    });
    document.body.classList.add('sin-scroll');
    document.getElementById('btn-menu').setAttribute('aria-expanded', 'true');
    setTimeout(() => document.getElementById('btn-cerrar-menu').focus(), 50);
}

function cerrarMenu({ devolverFoco = true } = {}) {
    if (!menuAbierto()) return;
    const overlay = document.getElementById('nav-overlay');

    document.getElementById('menu-principal').classList.remove('nav--abierto');
    overlay.classList.remove('nav-overlay--visible');
    document.body.classList.remove('sin-scroll');
    document.getElementById('btn-menu').setAttribute('aria-expanded', 'false');
    setTimeout(() => { overlay.hidden = true; }, 400);

    if (devolverFoco) document.getElementById('btn-menu').focus();
}

function iniciarMenuMovil() {
    const menu = document.getElementById('menu-principal');
    if (!menu) return;

    document.getElementById('btn-menu').addEventListener('click', abrirMenu);
    document.getElementById('btn-cerrar-menu').addEventListener('click', () => cerrarMenu());
    document.getElementById('nav-overlay').addEventListener('click', () => cerrarMenu());

    // Al elegir un enlace se cierra el menú (útil para las anclas de la misma página)
    menu.querySelectorAll('.nav__lista a').forEach((enlace) => {
        enlace.addEventListener('click', () => cerrarMenu({ devolverFoco: false }));
    });

    // Escape cierra el menú y Tab no se escapa del panel mientras está abierto
    document.addEventListener('keydown', (evento) => {
        if (!menuAbierto()) return;
        if (evento.key === 'Escape') {
            cerrarMenu();
            return;
        }
        if (evento.key !== 'Tab') return;
        const enfocables = [...menu.querySelectorAll('button, a[href]')];
        const primero = enfocables[0];
        const ultimo = enfocables[enfocables.length - 1];
        if (evento.shiftKey && document.activeElement === primero) {
            evento.preventDefault();
            ultimo.focus();
        } else if (!evento.shiftKey && document.activeElement === ultimo) {
            evento.preventDefault();
            primero.focus();
        }
    });

    // Si la pantalla pasa a tamaño escritorio con el menú abierto, se cierra
    consultaMovil.addEventListener('change', (evento) => {
        if (!evento.matches) cerrarMenu({ devolverFoco: false });
    });
}


/* --- 10. Página de detalle de producto (pages/producto.html?id=...) --- */

// Estrellas de calificación (llenas, media y vacías) para un valor de 0 a 5
function crearEstrellas(valor) {
    const redondeado = Math.round(valor * 2) / 2;
    return Array.from({ length: 5 }, (_, indice) => {
        if (redondeado >= indice + 1) return '<i class="fa-solid fa-star" aria-hidden="true"></i>';
        if (redondeado === indice + 0.5) return '<i class="fa-solid fa-star-half-stroke" aria-hidden="true"></i>';
        return '<i class="fa-regular fa-star" aria-hidden="true"></i>';
    }).join('');
}

// Devuelve la traducción al español (js/traducciones.js) o el texto original si no la hay
function traducir(grupo, clave) {
    if (typeof TRADUCCIONES === 'undefined' || clave == null) return clave;
    return TRADUCCIONES[grupo]?.[clave] ?? clave;
}

function renderizarDetalle(producto) {
    const traduccion = traducir('descripciones', producto.id);
    const descripcion = typeof traduccion === 'string' ? traduccion : producto.description;
    const contenedor = document.getElementById('detalle-contenido');
    const titulo = escaparHTML(producto.title);
    const categoria = CATEGORIAS[producto.category] ?? producto.category;
    const precioAnterior = producto.price / (1 - producto.discountPercentage / 100);
    const maximo = Math.max(1, Math.min(producto.stock, CANTIDAD_MAXIMA));
    const imagenes = producto.images?.length ? producto.images : [producto.thumbnail];
    const cantidadResenas = producto.reviews?.length ?? 0;

    // SEO: título y descripción de la pestaña con los datos del producto
    document.title = `${producto.title} | TechLab Store`;
    document.querySelector('meta[name="description"]')
        ?.setAttribute('content', `${producto.title}: ${descripcion}`.slice(0, 155));

    // Ruta de navegación (breadcrumb)
    const migasCategoria = document.getElementById('migas-categoria');
    migasCategoria.innerHTML = `<a href="productos.html?categoria=${encodeURIComponent(producto.category)}" class="migas__enlace">${escaparHTML(categoria)}</a>`;
    migasCategoria.hidden = false;
    document.getElementById('migas-actual').textContent = producto.title;

    contenedor.setAttribute('aria-busy', 'false');
    contenedor.innerHTML = `
        <article class="detalle">
            <div class="detalle__galeria">
                <div class="detalle__imagen-principal">
                    <img src="${escaparHTML(imagenes[0])}" alt="${titulo}" id="detalle-imagen" width="600" height="600">
                </div>
                ${imagenes.length > 1 ? `
                <div class="detalle__miniaturas" role="group" aria-label="Imágenes del producto">
                    ${imagenes.map((imagen, indice) => `
                    <button type="button" class="detalle__miniatura" data-imagen="${escaparHTML(imagen)}"
                        aria-label="Ver imagen ${indice + 1} de ${imagenes.length}" aria-pressed="${indice === 0}">
                        <img src="${escaparHTML(imagen)}" alt="" loading="lazy" width="76" height="76">
                    </button>`).join('')}
                </div>` : ''}
            </div>

            <div class="detalle__info">
                <span class="producto-card__categoria">${escaparHTML(categoria)}</span>
                <h1 class="detalle__titulo" id="detalle-titulo">${titulo}</h1>

                <div class="detalle__meta">
                    <span class="detalle__estrellas" role="img" aria-label="Calificación ${producto.rating.toFixed(1)} de 5">
                        ${crearEstrellas(producto.rating)}
                    </span>
                    <span><strong>${producto.rating.toFixed(1)}</strong>
                        ${cantidadResenas ? `· <a href="#resenas-producto" class="migas__enlace">${cantidadResenas} opiniones</a>` : ''}</span>
                    ${producto.brand ? `<span>Marca: <strong>${escaparHTML(producto.brand)}</strong></span>` : ''}
                </div>

                <div class="detalle__precios">
                    <span class="detalle__precio-ahora"><span class="sr-only">Precio: </span>${formatearPrecio(producto.price)}</span>
                    ${producto.discountPercentage > 0 ? `<span class="detalle__precio-antes"><span class="sr-only">Antes: </span>${formatearPrecio(precioAnterior)}</span>` : ''}
                </div>

                <p class="detalle__descripcion">${escaparHTML(descripcion)}</p>

                <div class="detalle__compra">
                    <div class="carrito-item__cantidad">
                        <button type="button" class="carrito-item__btn" id="detalle-restar" aria-label="Quitar una unidad" disabled>
                            <i class="fa-solid fa-minus" aria-hidden="true"></i>
                        </button>
                        <input type="number" class="carrito-item__input" id="detalle-cantidad" value="1" min="1" max="${maximo}"
                            aria-label="Cantidad">
                        <button type="button" class="carrito-item__btn" id="detalle-sumar" aria-label="Agregar una unidad"
                            ${maximo <= 1 ? 'disabled' : ''}>
                            <i class="fa-solid fa-plus" aria-hidden="true"></i>
                        </button>
                    </div>
                    <button type="button" class="btn btn--destacado detalle__agregar" id="detalle-agregar"
                        ${producto.stock < 1 ? 'disabled' : ''}>
                        ${ICONO_CARRITO.replace('width="16" height="16"', 'width="18" height="18"')}
                        ${producto.stock < 1 ? 'Sin stock' : 'Agregar al carrito'}
                    </button>
                </div>

                <ul class="detalle__datos">
                    <li class="detalle__dato"><i class="fa-solid fa-box" aria-hidden="true"></i>
                        <span>Stock disponible: <strong>${producto.stock} ${producto.stock === 1 ? 'unidad' : 'unidades'}</strong></span></li>
                    <li class="detalle__dato"><i class="fa-solid fa-truck-fast" aria-hidden="true"></i>
                        <span>Envío: <strong>${escaparHTML(traducir('envios', producto.shippingInformation) ?? 'A coordinar')}</strong></span></li>
                    <li class="detalle__dato"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i>
                        <span>Garantía: <strong>${escaparHTML(traducir('garantias', producto.warrantyInformation) ?? 'Oficial del fabricante')}</strong></span></li>
                    <li class="detalle__dato"><i class="fa-solid fa-rotate-left" aria-hidden="true"></i>
                        <span>Devoluciones: <strong>${escaparHTML(traducir('devoluciones', producto.returnPolicy) ?? '30 días')}</strong></span></li>
                </ul>
            </div>
        </article>`;

    iniciarControlesDetalle(producto, maximo);
    renderizarResenas(producto.reviews ?? []);
}

// Galería, selector de cantidad y botón "Agregar al carrito" del detalle
function iniciarControlesDetalle(producto, maximo) {
    const imagenPrincipal = document.getElementById('detalle-imagen');
    const miniaturas = document.querySelector('.detalle__miniaturas');
    miniaturas?.addEventListener('click', (evento) => {
        const boton = evento.target.closest('.detalle__miniatura');
        if (!boton) return;
        imagenPrincipal.src = boton.dataset.imagen;
        miniaturas.querySelectorAll('.detalle__miniatura').forEach((elemento) => {
            elemento.setAttribute('aria-pressed', String(elemento === boton));
        });
    });

    const input = document.getElementById('detalle-cantidad');
    const restar = document.getElementById('detalle-restar');
    const sumar = document.getElementById('detalle-sumar');

    const fijarCantidad = (valor) => {
        const numero = Number.parseInt(valor, 10);
        const cantidad = Number.isNaN(numero) ? 1 : Math.min(Math.max(numero, 1), maximo);
        input.value = cantidad;
        restar.disabled = cantidad <= 1;
        sumar.disabled = cantidad >= maximo;
    };

    restar.addEventListener('click', () => fijarCantidad(Number(input.value) - 1));
    sumar.addEventListener('click', () => fijarCantidad(Number(input.value) + 1));
    input.addEventListener('change', () => fijarCantidad(input.value));

    document.getElementById('detalle-agregar').addEventListener('click', () => {
        agregarAlCarrito(producto.id, Number(input.value));
        fijarCantidad(1);
    });
}

// Opiniones de clientes con las mismas tarjetas de las reseñas del inicio (CSS Grid)
function renderizarResenas(resenas) {
    const seccion = document.getElementById('resenas-producto');
    if (resenas.length === 0) return;

    const formatoFecha = new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });
    document.getElementById('lista-resenas').innerHTML = resenas.map((resena) => `
        <article class="testimonio-card">
            <div class="testimonio-card__cabecera">
                <div class="testimonio-card__estrellas" role="img" aria-label="Calificación: ${resena.rating} de 5 estrellas">
                    ${crearEstrellas(resena.rating)}
                </div>
            </div>
            <blockquote class="testimonio-card__cita">
                <p class="testimonio-card__comentario">"${escaparHTML(traducir('opiniones', resena.comment))}"</p>
            </blockquote>
            <div class="testimonio-card__autor">
                <span class="testimonio-card__inicial" aria-hidden="true">${escaparHTML(resena.reviewerName.charAt(0))}</span>
                <div class="testimonio-card__datos">
                    <h3 class="testimonio-card__nombre">${escaparHTML(resena.reviewerName)}</h3>
                    <span class="testimonio-card__cargo">${formatoFecha.format(new Date(resena.date))}</span>
                </div>
            </div>
        </article>`).join('');
    seccion.hidden = false;
}

// Productos de la misma categoría (sin repetir el actual)
async function cargarRelacionados(producto) {
    try {
        const respuesta = await fetch(`${API_URL}${producto.category}?limit=0&select=${CAMPOS_API}`);
        if (!respuesta.ok) return;
        const datos = await respuesta.json();
        const relacionados = datos.products.filter((item) => item.id !== producto.id).slice(0, 4);
        if (relacionados.length === 0) return;

        // Se suman al catálogo en memoria para que sus botones "agregar" funcionen
        productos.push(...relacionados);
        renderizarProductos(document.getElementById('lista-relacionados'), relacionados);
        document.getElementById('enlace-categoria').href = `productos.html?categoria=${encodeURIComponent(producto.category)}`;
        document.getElementById('relacionados').hidden = false;
    } catch (error) {
        console.error('Error al cargar productos relacionados:', error);
    }
}

function mostrarProductoNoEncontrado(mensaje) {
    const contenedor = document.getElementById('detalle-contenido');
    contenedor.setAttribute('aria-busy', 'false');
    contenedor.innerHTML = `
        <div class="estado-error" role="alert">
            <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
            <p>${mensaje}</p>
            <a href="productos.html" class="btn btn--secundario">Volver al catálogo</a>
        </div>`;
}

async function iniciarDetalleProducto() {
    const contenedor = document.getElementById('detalle-contenido');
    if (!contenedor) return;

    // El id del producto llega en la URL: producto.html?id=78
    const id = Number(new URLSearchParams(location.search).get('id'));
    if (!Number.isInteger(id) || id <= 0) {
        mostrarProductoNoEncontrado('No encontramos el producto que buscás.');
        return;
    }

    try {
        const respuesta = await fetch(`https://dummyjson.com/products/${id}`);
        if (respuesta.status === 404) {
            mostrarProductoNoEncontrado('Este producto no existe o ya no está disponible.');
            return;
        }
        if (!respuesta.ok) throw new Error(`La API respondió con el estado ${respuesta.status}`);

        const producto = await respuesta.json();
        productos = [producto];
        renderizarDetalle(producto);
        cargarRelacionados(producto);
    } catch (error) {
        console.error('Error al obtener el producto:', error);
        mostrarProductoNoEncontrado('No pudimos cargar el producto. Revisá tu conexión e intentá nuevamente.');
    }
}


/* --- 11. Inicialización --- */

document.addEventListener('DOMContentLoaded', () => {
    iniciarMenuMovil();
    iniciarDetalleProducto();
    iniciarPanelCarrito();
    renderizarCarrito();
    iniciarDestacados();
    iniciarCatalogo();
    iniciarFormularioContacto();
    iniciarNewsletter();
});
