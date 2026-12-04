# TechLab Store - Proyecto Final Front-End JS

**Curso:** Front-End JS  
**Institución:** Talento Tech (Agencia de Habilidades para el Futuro - Buenos Aires Ciudad)  
**Estudiante:** Gonzalo Orellana  
**Instancia:** Proyecto Final (HTML5, CSS3 y JavaScript)  
**Demo en Vivo (GitHub Pages):** [https://gonzaloorellana.github.io/proyecto-final-ecommerce-Gonzalo-Orellana/](https://gonzaloorellana.github.io/proyecto-final-ecommerce-Gonzalo-Orellana/)

---

## 📌 Propósito del Sitio

TechLab Store es una tienda online (e-commerce) de laptops, smartphones, tablets y accesorios tecnológicos orientada a desarrolladores y estudiantes de programación.

El sitio obtiene los productos en tiempo real desde una **API REST**, los muestra en tarjetas y permite al usuario:

- Explorar el catálogo completo, filtrarlo por categoría, buscar por nombre o marca y ordenarlo por precio, calificación o descuento.
- Ver la **página de detalle** de cada producto (galería de imágenes, descripción, stock, envío, garantía, opiniones y productos relacionados) y agregar la cantidad deseada al carrito.
- Agregar productos al **carrito de compras**, modificar cantidades, eliminarlos o vaciar el carrito.
- Ver en tiempo real el **contador de productos** y el **total de la compra**.
- **Simular una compra**, que genera un número de pedido y vacía el carrito.
- Conservar el carrito al recargar o cerrar la página gracias a `localStorage`.
- Enviar consultas mediante un **formulario de contacto** validado con JavaScript y procesado por Formspree.

---

## 📁 Estructura del Repositorio

```text
proyecto-final-ecommerce-Gonzalo-Orellana/
│
├── index.html              # Inicio: hero, categorías, ofertas y más vendidos (API), newsletter, novedades y reseñas
├── README.md               # Documentación del proyecto
│
├── pages/
│   ├── productos.html      # Catálogo completo con búsqueda, filtros y orden (API)
│   ├── producto.html       # Detalle de un producto (producto.html?id=...)
│   └── contacto.html       # Formulario de contacto (Formspree + validación JS)
│
├── css/
│   ├── styles.css          # Estilos globales, componentes, carrito, toasts y media queries
│   ├── productos.css       # Estilos del banner y las herramientas del catálogo
│   ├── producto.css        # Estilos de la página de detalle de producto
│   └── contacto.css        # Estilos del formulario, validación y media queries de contacto
│
├── js/
│   └── script.js           # Toda la interactividad: Fetch API, carrito, validaciones
│
└── img/                    # Imágenes del sitio
```

---

## 🛠️ Tecnologías y Funcionalidades

### HTML5 semántico
- Etiquetas `header`, `nav`, `main`, `section`, `article`, `aside`, `blockquote` y `footer`.
- Lista de navegación desordenada (`ul`) con enlaces internos a las secciones (Inicio, Ofertas, Reseñas) y a las páginas de Productos y Contacto.
- Contenido multimedia: imágenes de producto, banners, avatares e íconos.

### CSS3
- Hojas de estilo externas, tipografías de **Google Fonts** (Michroma, Plus Jakarta Sans, DM Sans) e íconos de **Font Awesome**.
- Fondos con colores, imágenes y degradados (`linear-gradient`).
- **Flexbox** para las tarjetas de productos, el header y el panel del carrito.
- **CSS Grid** para la sección de reseñas y la grilla de categorías.
- **Media Queries** para adaptar el sitio (incluida la sección de contacto) a tablets y celulares.

### JavaScript (`js/script.js`)
- **Fetch API + async/await** para consumir la API REST [DummyJSON](https://dummyjson.com/docs/products) (categorías laptops, smartphones, tablets y accesorios), con estado de carga y botón de reintento ante errores.
- **Manipulación del DOM** para generar las tarjetas (imagen, título, categoría, calificación y precio), los filtros y la lista del carrito.
- **Página de detalle**: lee el `id` de la URL con `URLSearchParams`, pide el producto a la API y genera la galería, el selector de cantidad, las opiniones y los productos relacionados.
- **Carrito dinámico**: agregar, sumar/restar o escribir la cantidad, eliminar, vaciar, contador en el header y total actualizado automáticamente.
- **Persistencia** con `localStorage` (y sincronización entre pestañas).
- **Simulación de compra** con número de pedido y resumen.
- **Validación del formulario de contacto**: campos obligatorios, largo mínimo y formato de correo, con mensajes de error por campo. El envío se realiza a **Formspree** con `fetch` y se informa el resultado al usuario.
- Validación del correo del newsletter y mensajes emergentes (toasts) para cada acción.

### SEO y accesibilidad
- Metaetiquetas `description`, `keywords`, `author`, `robots`, `theme-color`, `canonical` y Open Graph en cada página.
- Enlace "Saltar al contenido principal", foco visible al navegar con teclado, `aria-label`, `aria-live`, `aria-current`, `aria-pressed` e `aria-invalid`.
- El carrito funciona como diálogo accesible: se cierra con `Escape`, mantiene el foco dentro mientras está abierto y lo devuelve al botón que lo abrió.
- Respeta la preferencia `prefers-reduced-motion`.

---

## ▶️ Cómo verlo localmente

Al usar `fetch`, conviene abrir el sitio con un servidor local (por ejemplo, la extensión **Live Server** de VS Code) en lugar de abrir el archivo directamente.

## 🌐 Publicación

El sitio está publicado en **GitHub Pages**:  
[https://gonzaloorellana.github.io/proyecto-final-ecommerce-Gonzalo-Orellana/](https://gonzaloorellana.github.io/proyecto-final-ecommerce-Gonzalo-Orellana/)
