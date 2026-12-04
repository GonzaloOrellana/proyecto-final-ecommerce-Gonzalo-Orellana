/* ==========================================================================
   TechLab Store - traducciones.js
   La API (DummyJSON) entrega sus textos en inglés. Este archivo contiene la
   traducción al español de las descripciones de cada producto (por id), de las
   opiniones de clientes y de los datos de envío, garantía y devoluciones.
   Si llega un texto sin traducción, script.js muestra el original.
   ========================================================================== */

'use strict';

const TRADUCCIONES = {
    /* --- Descripciones de productos (clave: id del producto en la API) --- */
    descripciones: {
        // Laptops
        78: 'La MacBook Pro de 14 pulgadas en gris espacial es una laptop potente y elegante, con el chip M1 Pro de Apple para un rendimiento excepcional y una impresionante pantalla Retina.',
        79: 'La Asus Zenbook Pro Dual Screen es un equipo de alto rendimiento con doble pantalla, que brinda productividad y versatilidad a profesionales creativos.',
        80: 'La Huawei Matebook X Pro es una laptop delgada y con estilo, con pantalla táctil de alta resolución, que ofrece una experiencia premium para usuarios en movimiento.',
        81: 'La Lenovo Yoga 920 es una laptop convertible 2 en 1 con bisagra flexible que permite usarla como laptop o como tablet, ofreciendo versatilidad y portabilidad.',
        82: 'La nueva DELL XPS 13 9300 es un equipo compacto y potente, con pantalla InfinityEdge prácticamente sin bordes y un rendimiento de alta gama para todo tipo de tareas.',

        // Smartphones
        121: 'El iPhone 5s es un smartphone clásico, reconocido por su diseño compacto y las funciones avanzadas que ofrecía en su lanzamiento. Aunque es un modelo anterior, sigue brindando una experiencia confiable.',
        122: 'El iPhone 6 es un smartphone elegante y capaz, con una pantalla más grande y mejor rendimiento. Incorporó nuevas funciones y elementos de diseño que lo convirtieron en una opción muy popular en su momento.',
        123: 'El iPhone 13 Pro es un smartphone de vanguardia con un potente sistema de cámaras, un chip de alto rendimiento y una pantalla impresionante. Ofrece funciones avanzadas para quienes exigen tecnología de primer nivel.',
        124: 'El iPhone X es un smartphone insignia con pantalla OLED sin bordes, reconocimiento facial (Face ID) y un rendimiento sobresaliente. Representa un hito en el diseño y la innovación del iPhone.',
        125: 'El Oppo A57 es un smartphone de gama media reconocido por su diseño elegante y sus buenas prestaciones. Ofrece un equilibrio entre rendimiento y precio que lo vuelve una opción muy elegida.',
        126: 'El Oppo F19 Pro Plus es un smartphone completo, enfocado en la cámara. Cuenta con funciones fotográficas avanzadas y un rendimiento potente para una experiencia premium.',
        127: 'La serie Oppo K1 ofrece una gama de smartphones con distintas funciones y especificaciones. Reconocida por su diseño con estilo y su rendimiento confiable, se adapta a las preferencias de cada usuario.',
        128: 'El Realme C35 es un smartphone económico, pensado para brindar las funciones esenciales del uso diario. Ofrece un rendimiento confiable y una experiencia fácil de usar.',
        129: 'El Realme X es un smartphone de gama media reconocido por su diseño elegante y su gran pantalla. Ofrece un buen equilibrio entre rendimiento y cámara para quienes buscan un equipo de calidad.',
        130: 'El Realme XT es un smartphone completo, enfocado en la cámara. Incluye sensores avanzados que logran fotos y videos de alta calidad, ideal para amantes de la fotografía.',
        131: 'El Samsung Galaxy S7 es un smartphone insignia reconocido por su diseño elegante y sus funciones avanzadas. Tiene pantalla de alta resolución, cámara potente y un rendimiento sólido.',
        132: 'El Samsung Galaxy S8 es un smartphone premium con pantalla Infinity Display que ofrece una experiencia visual impactante. Cuenta con cámaras avanzadas y tecnología de vanguardia.',
        133: 'El Samsung Galaxy S10 es un equipo insignia con pantalla Dynamic AMOLED, un sistema de cámaras versátil y un rendimiento potente. Representa la innovación y la excelencia en smartphones.',
        134: 'El Vivo S1 es un smartphone de gama media con estilo que combina diseño y rendimiento. Tiene una pantalla vibrante, un buen sistema de cámaras y un funcionamiento confiable.',
        135: 'El Vivo V9 es un smartphone reconocido por su diseño elegante y por enfocarse en selfies de alta calidad. Tiene pantalla con notch, cámara dual y un diseño moderno.',
        136: 'El Vivo X21 es un smartphone premium enfocado en la tecnología de vanguardia. Incluye lector de huellas en la pantalla, pantalla de alta resolución y cámaras avanzadas.',

        // Tablets
        159: 'El iPad Mini 2021 en color blanco estelar es una tablet compacta y potente de Apple. Con una impresionante pantalla Retina, un potente chip de la serie A y un diseño elegante, ofrece una experiencia premium.',
        160: 'La Samsung Galaxy Tab S8 Plus en gris es una tablet Android de alto rendimiento. Con una gran pantalla AMOLED, un procesador potente y compatibilidad con S Pen, es ideal para trabajar y entretenerse.',
        161: 'La Samsung Galaxy Tab en blanco es una tablet Android elegante y versátil. Con una pantalla vibrante, batería de larga duración y muchas funciones, brinda una gran experiencia para todo tipo de tareas.',

        // Accesorios
        99: 'El Amazon Echo Plus es un parlante inteligente con control por voz de Alexa integrado. Ofrece un sonido de calidad premium y funciona como centro para controlar los dispositivos del hogar inteligente.',
        100: 'Los Apple AirPods ofrecen una experiencia de audio inalámbrico sin complicaciones. Con emparejamiento sencillo, sonido de alta calidad e integración con Siri, son ideales para escuchar en cualquier lugar.',
        101: 'Los Apple AirPods Max en plateado son auriculares over-ear premium con audio de alta fidelidad, ecualización adaptativa y cancelación activa de ruido. Sonido envolvente con estilo.',
        102: 'El cargador inalámbrico Apple AirPower permite cargar tus dispositivos Apple compatibles sin cables. Solo apoyalos sobre la base de carga para cargarlos sin esfuerzo.',
        103: 'El Apple HomePod Mini en gris cósmico es un parlante inteligente compacto que ofrece un audio sorprendente y se integra perfectamente con el ecosistema Apple para un hogar inteligente.',
        104: 'El cargador Apple para iPhone es un cargador de alta calidad diseñado para cargar tu iPhone de forma rápida y eficiente. Mantené tu dispositivo siempre con batería y listo para usar.',
        105: 'La batería externa Apple MagSafe es una forma práctica y portátil de sumar autonomía a tu iPhone compatible con MagSafe. Se adhiere magnéticamente para una conexión segura.',
        106: 'El Apple Watch Series 4 en dorado es un smartwatch elegante y avanzado, con monitoreo de frecuencia cardíaca, seguimiento de actividad física y una hermosa pantalla Retina.',
        107: 'Los auriculares inalámbricos Beats Flex ofrecen una experiencia de audio cómoda y versátil. Con auriculares magnéticos y hasta 12 horas de batería, son ideales para el uso diario.',
        108: 'La funda de silicona con MagSafe para iPhone 12 en color ciruela es una funda protectora y con estilo. Incorpora la tecnología MagSafe para colocar accesorios fácilmente.',
        109: 'El monopié es un accesorio de cámara versátil para lograr tomas estables y ajustables. Perfecto para capturar selfies, fotos grupales y videos con facilidad.',
        110: 'La lámpara para selfies es una luz LED portátil y ajustable, diseñada para mejorar tus selfies y videollamadas. Colocala en tu iPhone para lograr fotos bien iluminadas.',
        111: 'El palo para selfies tipo monopié es extensible y plegable, ideal para capturar la selfie o la foto grupal perfecta. Compatible con smartphones y cámaras.',
        112: 'El pedestal de cámara para estudio de TV es un sistema de soporte profesional para movimientos de cámara suaves y precisos en estudio. Ideal para transmisiones y producciones.'
    },

    /* --- Opiniones de clientes (frases que devuelve la API) --- */
    opiniones: {
        'Very happy with my purchase!': '¡Muy contento con mi compra!',
        'Very satisfied!': '¡Muy satisfecho!',
        'Highly recommended!': '¡Muy recomendable!',
        'Not worth the price!': '¡No vale lo que cuesta!',
        'Would buy again!': '¡Lo volvería a comprar!',
        'Great value for money!': '¡Excelente relación precio-calidad!',
        'Poor quality!': '¡Mala calidad!',
        'Disappointing product!': '¡Un producto decepcionante!',
        'Not as described!': '¡No es como lo describen!',
        'Excellent quality!': '¡Excelente calidad!',
        'Great product!': '¡Gran producto!',
        'Very pleased!': '¡Muy conforme!',
        'Very dissatisfied!': '¡Muy insatisfecho!',
        'Very unhappy with my purchase!': '¡Muy descontento con mi compra!',
        'Highly impressed!': '¡Me sorprendió muchísimo!',
        'Fast shipping!': '¡Envío rapidísimo!',
        'Would not recommend!': '¡No lo recomiendo!',
        'Very disappointed!': '¡Muy decepcionado!',
        'Awesome product!': '¡Un producto increíble!',
        'Waste of money!': '¡Una pérdida de dinero!',
        'Would not buy again!': '¡No lo volvería a comprar!'
    },

    /* --- Envío --- */
    envios: {
        'Ships overnight': 'Se despacha en 24 horas',
        'Ships in 1-2 business days': 'Se despacha en 1 a 2 días hábiles',
        'Ships in 3-5 business days': 'Se despacha en 3 a 5 días hábiles',
        'Ships in 1 week': 'Se despacha en 1 semana',
        'Ships in 2 weeks': 'Se despacha en 2 semanas',
        'Ships in 1 month': 'Se despacha en 1 mes'
    },

    /* --- Garantía --- */
    garantias: {
        'No warranty': 'Sin garantía',
        '1 month warranty': '1 mes',
        '3 months warranty': '3 meses',
        '6 months warranty': '6 meses',
        '1 year warranty': '1 año',
        '2 year warranty': '2 años',
        '3 year warranty': '3 años',
        'Lifetime warranty': 'De por vida'
    },

    /* --- Devoluciones --- */
    devoluciones: {
        'No return policy': 'No admite devoluciones',
        '7 days return policy': '7 días',
        '30 days return policy': '30 días',
        '60 days return policy': '60 días',
        '90 days return policy': '90 días'
    }
};
