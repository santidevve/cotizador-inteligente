export const generateLocalMockQuote = (clientInfo, projectType, responses) => {
  const name = clientInfo.name || 'Cliente';
  
  const getAnswer = (qKey) => {
    const res = responses.find(r => r.question.toLowerCase().includes(qKey.toLowerCase()));
    return res ? res.answer : null;
  };

  if (projectType === 'shopify') {
    const customization = getAnswer('personalización') || 'Plantilla estándar';
    
    return {
      resumen_ejecutivo: `Propuesta de diseño e implementación de Tienda E-commerce en Shopify para ${name}. Se desarrollará una tienda en línea moderna optimizada para dispositivos móviles, configurando el catálogo, pasarelas de pago y diseño visual según las preferencias indicadas.`,
      complejidad_estimada: customization.includes('medida') ? 'Alta' : 'Media',
      desglose_alcance: [
        {
          fase: "Fase 1: Configuración Inicial y Estructura",
          descripcion: "Creación de la cuenta de Shopify, configuración de dominio, carga de catálogo base e integración de pasarelas de pago (Stripe/PayPal).",
          duracion_semanas: 2
        },
        {
          fase: "Fase 2: Diseño y Personalización",
          descripcion: `Adaptación del tema visual (${customization}) con la identidad de marca del cliente. Estructuración de páginas de políticas y contacto.`,
          duracion_semanas: 2
        },
        {
          fase: "Fase 3: Pruebas y Lanzamiento",
          descripcion: "Pruebas de pasarela de pago en modo Sandbox, optimización de velocidad de carga y capacitación para la gestión de productos.",
          duracion_semanas: 1
        }
      ],
      cronograma: {
        duracion_total_semanas: 5,
        hitos: [
          { hito: "Estructura y catálogo configurados", semana: 2 },
          { hito: "Diseño aprobado e integraciones listas", semana: 4 },
          { hito: "Lanzamiento oficial de la tienda", semana: 5 }
        ]
      },
      riesgos_y_supuestos: [
        "El cliente proveerá las imágenes de producto y descripciones en la primera semana.",
        "No incluye el costo de la suscripción mensual de Shopify ni de aplicaciones premium de terceros.",
        "Se asume que las cuentas de pasarelas de pago (Stripe/PayPal) ya están verificadas por el cliente."
      ]
    };
  } else if (projectType === 'app') {
    const purpose = getAnswer('propósito') || 'Aplicación web a la medida';
    const features = getAnswer('funciones') || ['Panel de administración', 'Base de datos'];
    const featuresList = Array.isArray(features) ? features.join(', ') : features;

    return {
      resumen_ejecutivo: `Propuesta técnica para el desarrollo de una Aplicación Web a la Medida orientada a: ${purpose}. El desarrollo contempla una arquitectura moderna y escalable, cubriendo las funciones clave solicitadas: ${featuresList}.`,
      complejidad_estimada: 'Alta',
      desglose_alcance: [
        {
          fase: "Fase 1: Diseño UI/UX y Arquitectura",
          descripcion: "Diseño de wireframes interactivos y definición de la arquitectura de la base de datos y endpoints del servidor.",
          duracion_semanas: 3
        },
        {
          fase: "Fase 2: Desarrollo Frontend y Backend",
          descripcion: `Codificación del panel visual (React) y la API del servidor (Node.js/Express) implementando las funcionalidades requeridas: ${featuresList}.`,
          duracion_semanas: 6
        },
        {
          fase: "Fase 3: Control de Calidad y Despliegue",
          descripcion: "Pruebas de seguridad, optimización de consultas, corrección de bugs y despliegue inicial en servidores en la nube (AWS/Vercel).",
          duracion_semanas: 2
        }
      ],
      cronograma: {
        duracion_total_semanas: 11,
        hitos: [
          { hito: "Aprobación de prototipos visuales", semana: 3 },
          { hito: "Entrega de versión Alpha (Core y Base de datos)", semana: 7 },
          { hito: "Entrega de versión Beta (Funciones completas)", semana: 9 },
          { hito: "Despliegue en producción y capacitación", semana: 11 }
        ]
      },
      riesgos_y_supuestos: [
        "Se requiere la retroalimentación oportuna en cada hito para evitar retrasos.",
        "El alojamiento y servicios en la nube (ej. AWS, Firebase) serán pagados directamente por el cliente.",
        "Se asume que las APIs de terceros a integrar cuentan con documentación clara y accesos provistos a tiempo."
      ]
    };
  } else {
    const sections = getAnswer('secciones') || 'Inicio, Quiénes Somos, Servicios, Contacto';
    
    return {
      resumen_ejecutivo: `Propuesta para el desarrollo de un Sitio Web Corporativo para ${name}. Diseñado para transmitir profesionalismo, optimizado para SEO local y adaptativo a todo tipo de pantallas (móviles, tablets y computadoras).`,
      complejidad_estimada: 'Baja',
      desglose_alcance: [
        {
          fase: "Fase 1: Estructura y Redacción",
          descripcion: `Definición del mapa del sitio cubriendo las secciones solicitadas: ${sections}. Creación de la maqueta estructural.`,
          duracion_semanas: 1
        },
        {
          fase: "Fase 2: Diseño Visual y Contenidos",
          descripcion: "Desarrollo del diseño visual integrando logotipo, colores de marca, imágenes corporativas y textos redactados.",
          duracion_semanas: 2
        },
        {
          fase: "Fase 3: Programación y SEO",
          descripcion: "Desarrollo del sitio web en código limpio, configuración del SEO básico (Meta tags, Google Search Console) e integración de formulario de contacto.",
          duracion_semanas: 1
        }
      ],
      cronograma: {
        duracion_total_semanas: 4,
        hitos: [
          { hito: "Estructura del sitio aprobada", semana: 1 },
          { hito: "Diseño visual y contenidos aprobados", semana: 3 },
          { hito: "Sitio web publicado y optimizado", semana: 4 }
        ]
      },
      riesgos_y_supuestos: [
        "El cliente proporcionará los textos finales y logotipos en formatos vectoriales.",
        "Incluye soporte técnico gratuito durante los primeros 30 días posteriores al lanzamiento.",
        "El costo del hosting y dominio no está incluido en este presupuesto."
      ]
    };
  }
};
