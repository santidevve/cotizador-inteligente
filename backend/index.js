import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fetch from 'node-fetch';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

/**
 * Genera una propuesta técnica estática predefinida (Mock) para simular la respuesta
 * del LLM cuando la API Key no está configurada o se ejecuta en Modo Demo.
 * 
 * @param {object} clientInfo - Información de contacto del cliente.
 * @param {string} clientInfo.name - Nombre completo del cliente.
 * @param {string} clientInfo.email - Correo electrónico del cliente.
 * @param {string} clientInfo.phone - Teléfono de contacto del cliente.
 * @param {string} projectType - Tipo de proyecto ('web' | 'shopify' | 'app').
 * @param {Array<object>} responses - Respuestas proporcionadas en el formulario.
 * @param {string} responses[].question - Pregunta formulada en el formulario.
 * @param {string|string[]} responses[].answer - Respuesta del cliente.
 * @returns {object} Objeto que representa la propuesta conceptual del proyecto.
 */
const generateMockQuote = (clientInfo, projectType, responses) => {
  const name = clientInfo.name || 'Cliente';
  
  /**
   * Obtiene la respuesta de una pregunta específica filtrando por palabra clave.
   * 
   * @param {string} qKey - Palabra clave de la pregunta a buscar.
   * @returns {string|string[]|null} Respuesta del cliente o null si no se encuentra.
   */
  const getAnswer = (qKey) => {
    const res = responses.find(r => r.question.toLowerCase().includes(qKey.toLowerCase()));
    return res ? res.answer : null;
  };


  if (projectType === 'shopify') {
    const catalogSize = getAnswer('catálogo') || '10-50 productos';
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
    // Corporativa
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

/**
 * Endpoint POST para generar propuestas de requerimientos de proyectos.
 * Valida los datos entrantes y realiza una petición a OpenRouter para estructurar la propuesta
 * técnica en formato JSON usando inteligencia artificial. Si no hay API Key disponible,
 * se ejecuta en Modo Demo devolviendo una cotización predefinida.
 * 
 * @route POST /api/quote
 * @param {express.Request} req - Petición Express. Contiene clientInfo, projectType y responses en req.body.
 * @param {express.Response} res - Respuesta Express. Retorna el JSON de la propuesta y metadatos de ejecución.
 * @returns {Promise<void>}
 */
app.post('/api/quote', async (req, res) => {
  const { clientInfo, projectType, responses } = req.body;


  if (!clientInfo || !projectType || !responses) {
    return res.status(400).json({ error: 'Faltan datos requeridos (clientInfo, projectType, responses).' });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  const model = process.env.OPENROUTER_MODEL || 'openrouter/free';

  // Demo Mode check
  if (!apiKey || apiKey.trim() === '' || apiKey.startsWith('tu_api_key')) {
    console.log('⚠️ OPENROUTER_API_KEY no configurada. Ejecutando en Modo Demo con respuesta predefinida.');
    
    // Simulate delay for realism
    await new Promise(resolve => setTimeout(resolve, 2000));
    const mockQuote = generateMockQuote(clientInfo, projectType, responses);
    return res.json({ quote: mockQuote, demo: true });
  }

  try {
    // Structure responses as a clean text block
    const formattedResponses = responses.map(r => `- **${r.question}**: ${Array.isArray(r.answer) ? r.answer.join(', ') : r.answer}`).join('\n');
    
    const prompt = `Actúa como un Estimador de Proyectos y Director de Tecnología experimentado. Analiza los requerimientos del cliente para generar una propuesta conceptual y desglose de fases en formato JSON.
    
DATOS DEL PROYECTO:
- Cliente: ${clientInfo.name}
- Tipo de Proyecto: ${projectType === 'web' ? 'Página Web Corporativa' : projectType === 'shopify' ? 'E-commerce Shopify' : 'Aplicación Web a la Medida'}
- Requerimientos:
${formattedResponses}

Tu respuesta DEBE ser únicamente un objeto JSON válido que cumpla estrictamente el siguiente esquema:
{
  "resumen_ejecutivo": "Un texto de 2 o 3 párrafos describiendo la solución propuesta, alcance general del proyecto y tecnologías clave sugeridas.",
  "complejidad_estimada": "Baja" o "Media" o "Alta",
  "desglose_alcance": [
    {
      "fase": "Nombre de la Fase (ej: Fase 1: Planificación)",
      "descripcion": "Detalles específicos de las tareas a realizar en esta etapa.",
      "duracion_semanas": 2
    }
  ],
  "cronograma": {
    "duracion_total_semanas": 6,
    "hitos": [
      { "hito": "Descripción del entregable de este hito", "semana": 2 }
    ]
  },
  "riesgos_y_supuestos": [
    "Un supuesto o riesgo del proyecto (ej: El cliente provee los accesos a tiempo)."
  ]
}

REGLAS CRÍTICAS:
1. NO incluyas ninguna estimación financiera, costos, precios ni tarifas en ninguna parte de tu respuesta.
2. No agregues textos de introducción como "Aquí tienes tu cotización" ni despedidas.
3. Tu salida debe ser exclusivamente JSON puro y bien estructurado.
4. No envuelvas el JSON en bloques de código markdown como \`\`\`json.
5. Concéntrate en detallar de forma clara y lógica el alcance técnico y las fases del proyecto.`;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:5173',
        'X-Title': 'Formulario Cotizador Inteligente'
      },
      body: JSON.stringify({
        model: model,
        messages: [
          { role: 'user', content: prompt }
        ],
        response_format: { type: 'json_object' },
        temperature: 0.7
      }),
      timeout: 35000
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Error de OpenRouter (${response.status}): ${errorText}`);
    }

    const data = await response.json();
    let textContent = data.choices[0]?.message?.content || '';

    // Robust cleanup and extraction of the JSON block
    const extractJSON = (str) => {
      const firstBrace = str.indexOf('{');
      const lastBrace = str.lastIndexOf('}');
      if (firstBrace === -1 || lastBrace === -1 || firstBrace > lastBrace) {
        throw new Error('No se encontró estructura JSON.');
      }
      return str.substring(firstBrace, lastBrace + 1);
    };

    let cleanedContent = textContent.trim();
    try {
      cleanedContent = extractJSON(textContent);
    } catch (e) {
      console.warn('Advertencia: No se encontraron llaves de objeto JSON. Se intentará parseo directo.');
    }

    try {
      const parsedQuote = JSON.parse(cleanedContent);
      
      // Safety filter: ensure no price estimation keys were outputted
      delete parsedQuote.estimacion_financiera;
      delete parsedQuote.costo;
      delete parsedQuote.precio;
      
      res.json({ quote: parsedQuote, demo: false });
    } catch (parseError) {
      console.error('Error al parsear el JSON generado por el LLM:', textContent);
      const fallback = generateMockQuote(clientInfo, projectType, responses);
      fallback.resumen_ejecutivo = `[Nota: Error de formato AI - Usando estimación predefinida] ${fallback.resumen_ejecutivo}`;
      res.json({ quote: fallback, demo: true, parseError: true });
    }

  } catch (error) {
    console.error('Error en el backend generando la cotización:', error);
    res.status(500).json({ error: 'Ocurrió un error al generar la cotización. Detalle: ' + error.message });
  }
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    if (!process.env.OPENROUTER_API_KEY) {
      console.log('⚠️ AVISO: OPENROUTER_API_KEY no encontrada en .env. El servidor responderá en MODO DEMO (cotizaciones predefinidas).');
    }
  });
}

export default app;
