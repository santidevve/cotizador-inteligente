/**
 * Listado de tipos de proyecto soportados por el cotizador inteligente,
 * incluyendo su identificador, título, descripción larga e icono representativo.
 * 
 * @type {Array<{id: string, title: string, description: string, icon: string}>}
 */
export const projectTypes = [
  {
    id: 'web',
    title: 'Página Web Corporativa',
    description: 'Sitios web institucionales, landing pages y presencia digital profesional.',
    icon: 'Globe'
  },
  {
    id: 'app',
    title: 'Aplicación Web a la Medida',
    description: 'Sistemas web personalizados, SaaS, portales interactivos y bases de datos.',
    icon: 'Cpu'
  },
  {
    id: 'shopify',
    title: 'E-commerce Shopify',
    description: 'Tiendas online construidas sobre Shopify, configuración de catálogo y pasarelas.',
    icon: 'ShoppingBag'
  }
];

/**
 * Estructura de preguntas del asistente dinámico agrupadas por tipo de proyecto.
 * Cada pregunta define su ID, etiqueta visual, tipo de control (select, multiselect, text)
 * y las opciones o marcadores correspondientes.
 * 
 * @type {Record<string, Array<{id: string, label: string, type: string, description?: string, options?: string[], placeholder?: string}>>}
 */
export const questionsByProjectType = {
  web: [
    {
      id: 'sections',
      label: '¿Qué secciones principales necesitas en tu sitio web?',
      type: 'multiselect',
      description: 'Selecciona las páginas o secciones necesarias.',
      options: [
        'Inicio (Landing Page)',
        'Quiénes Somos / Historia',
        'Nuestros Servicios / Productos',
        'Contacto con Formulario',
        'Blog / Noticias',
        'Galería de Fotos/Trabajos',
        'Preguntas Frecuentes (FAQ)'
      ]
    },
    {
      id: 'design',
      label: '¿Cómo requieres el diseño visual del sitio?',
      type: 'select',
      description: 'Elige el nivel de personalización del diseño.',
      options: [
        'Adaptar una plantilla existente a mis colores y logo (Económico)',
        'Diseño visual exclusivo a la medida en Figma antes de programar (Premium)',
        'Tengo mi propio diseño listo en Figma/Adobe XD'
      ]
    },
    {
      id: 'cms',
      label: '¿Necesitas un gestor de contenidos (CMS) para editar el texto tú mismo?',
      type: 'select',
      description: 'Para realizar cambios sin depender de un programador.',
      options: [
        'No, prefiero un sitio estático súper rápido (yo no editaré los textos)',
        'Sí, necesito WordPress o similar para editar contenidos fácilmente',
        'Sí, requiero un CMS moderno y sin cabeza (Headless CMS)'
      ]
    },
    {
      id: 'additional_features',
      label: '¿Qué funciones adicionales te gustaría integrar?',
      type: 'multiselect',
      description: 'Selecciona las que apliquen.',
      options: [
        'Formulario de contacto básico',
        'Botón de chat directo a WhatsApp',
        'Mapa interactivo (Google Maps)',
        'Multilenguaje (Español / Inglés)',
        'Integración con Newsletter (Mailchimp/etc)'
      ]
    },
    {
      id: 'timeline',
      label: '¿Cuál es el plazo estimado para el lanzamiento?',
      type: 'select',
      description: 'Elige la urgencia del proyecto.',
      options: [
        'Normal (4 a 6 semanas)',
        'Urgente (Menos de 3 semanas)',
        'Flexible (Sin fecha límite estricta)'
      ]
    },
    {
      id: 'extra_notes',
      label: 'Notas adicionales y requerimientos específicos',
      type: 'text',
      placeholder: 'Describe brevemente el negocio y cualquier detalle que nos ayude a cotizar mejor...',
      description: 'Cuéntanos un poco más sobre el proyecto.'
    }
  ],
  app: [
    {
      id: 'purpose',
      label: '¿Cuál es el propósito o función principal de la aplicación?',
      type: 'text',
      placeholder: 'Ej: Un portal de clientes para subir documentos, o un SaaS de facturación...',
      description: 'Define la meta principal de tu aplicación.'
    },
    {
      id: 'user_roles',
      label: '¿Qué roles o tipos de usuarios interactuarán con el sistema?',
      type: 'multiselect',
      description: 'Selecciona los roles necesarios para definir los paneles de acceso.',
      options: [
        'Administrador General (Panel de control total)',
        'Usuarios / Clientes finales (Registro y perfil propio)',
        'Empleados / Operadores (Visualizar tareas internas)',
        'Invitados o usuarios públicos (Sin registro)'
      ]
    },
    {
      id: 'features',
      label: '¿Qué características técnicas clave requiere la aplicación?',
      type: 'multiselect',
      description: 'Selecciona los módulos interactivos que tendrá la app.',
      options: [
        'Autenticación (Registro de usuarios e inicio de sesión)',
        'Buscador avanzado y filtros de información',
        'Pasarela de pagos en línea (Stripe, PayPal, MercadoPago)',
        'Generador de reportes en PDF o Excel',
        'Chat interno o sistema de mensajería',
        'Notificaciones por correo o en tiempo real (Websockets)',
        'Panel con gráficos y estadísticas visuales'
      ]
    },
    {
      id: 'integrations',
      label: '¿Se requiere integración con otros sistemas externos?',
      type: 'multiselect',
      description: 'APIs externas o herramientas que usas actualmente.',
      options: [
        'Ninguna, es un sistema autónomo',
        'Integración con CRM (HubSpot, Salesforce)',
        'Integración con ERP o software contable',
        'Integración con redes sociales (Login social / compartir)',
        'APIs personalizadas de terceros'
      ]
    },
    {
      id: 'timeline',
      label: '¿Cuál es tu expectativa de tiempo de desarrollo?',
      type: 'select',
      description: 'El desarrollo de apps toma más tiempo debido a la lógica.',
      options: [
        'Fase de pruebas en 2-3 meses (Estándar)',
        'Lanzamiento rápido en 1-2 meses (Requiere priorizar alcance)',
        'Plan a largo plazo (Más de 4 meses)'
      ]
    },
    {
      id: 'extra_notes',
      label: 'Notas adicionales y requerimientos específicos',
      type: 'text',
      placeholder: 'Detalla cómo imaginas que funcionará la lógica de negocio o cualquier requerimiento de seguridad...',
      description: 'Detalles técnicos o funcionales adicionales.'
    }
  ],
  shopify: [
    {
      id: 'catalog_size',
      label: '¿Aproximadamente cuántos productos tendrá tu tienda?',
      type: 'select',
      description: 'Para estimar la carga de catálogo y configuración de colecciones.',
      options: [
        'Menos de 20 productos',
        'Entre 20 y 100 productos',
        'Entre 100 y 500 productos',
        'Más de 500 productos'
      ]
    },
    {
      id: 'theme_customization',
      label: '¿Qué tipo de diseño visual requieres para tu Shopify?',
      type: 'select',
      description: 'Shopify cuenta con plantillas y también permite desarrollo a medida.',
      options: [
        'Configurar una plantilla gratuita de Shopify adaptada a mi marca',
        'Comprar y personalizar una plantilla premium de la tienda de Shopify (Costo de plantilla no incluido)',
        'Diseño exclusivo a medida codificado en Liquid (Máxima personalización)'
      ]
    },
    {
      id: 'payments_and_shipping',
      label: '¿Qué métodos de pago y envío planeas configurar?',
      type: 'multiselect',
      description: 'Selecciona las pasarelas y métodos logísticos.',
      options: [
        'Pasarelas estándar (Shopify Payments, PayPal, Stripe)',
        'Pasarelas locales (MercadoPago, Conekta, dLocal)',
        'Configuración de envíos con tarifas planas / zonas de envío',
        'Integración directa con paqueterías (FedEx, DHL, Shipstation, etc.)',
        'Pago contra entrega (Cash on Delivery)'
      ]
    },
    {
      id: 'special_modules',
      label: '¿Requieres alguna funcionalidad avanzada o aplicación especial?',
      type: 'multiselect',
      description: 'Módulos comerciales específicos.',
      options: [
        'Sistema de suscripciones recurrentes para productos',
        'Tienda multi-idioma y multi-moneda automatizada',
        'Venta mayorista / B2B (Sección con precios especiales)',
        'Personalizador dinámico de producto (Grabados, textos, colores)',
        'Integración con Pixel de Facebook e Instagram Shopping'
      ]
    },
    {
      id: 'migration',
      label: '¿Necesitas migrar datos desde otra plataforma?',
      type: 'select',
      description: 'Migración de clientes, productos e historial.',
      options: [
        'No, es una tienda totalmente nueva',
        'Sí, desde WooCommerce / WordPress',
        'Sí, desde otra plataforma (Magento, Prestashop, etc.)',
        'Sí, tengo un listado masivo en Excel/CSV'
      ]
    },
    {
      id: 'timeline',
      label: '¿Para cuándo necesitas tener la tienda lista para vender?',
      type: 'select',
      description: 'Elige tu cronograma objetivo.',
      options: [
        'En 3 a 4 semanas (Recomendado)',
        'Urgente (Menos de 2 semanas)',
        'Flexible (Sin fecha límite estricta)'
      ]
    },
    {
      id: 'extra_notes',
      label: 'Notas adicionales y requerimientos específicos',
      type: 'text',
      placeholder: 'Coméntanos sobre tus competidores, si ya tienes cuenta de Shopify creada o qué apps adicionales consideras críticas...',
      description: 'Detalles adicionales sobre tu e-commerce.'
    }
  ]
};
