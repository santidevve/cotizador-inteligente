# Requerimiento.ia - Cotizador Inteligente

Plataforma inteligente para la estructuración automática de requerimientos técnicos y generación de propuestas conceptuales de desarrollo (con desglose de fases, cronograma, hitos y consideraciones técnicas) utilizando modelos de lenguaje (LLMs) a través de la API de OpenRouter.

La aplicación consta de un frontend interactivo en React + Vite y un servidor proxy backend en Node.js + Express.

---

## Estructura del Proyecto

```text
cotizador-inteligente/
├── backend/                  # Servidor proxy Express
│   ├── index.js              # Lógica principal, OpenRouter integration y mock data
│   ├── openapi.yaml          # Especificación OpenAPI de la API
│   ├── package.json          # Dependencias y scripts del backend
│   └── .env.example          # Plantilla de variables de entorno para el backend
├── frontend/                 # Aplicación cliente React + Vite
│   ├── src/
│   │   ├── components/       # Componentes visuales (Home, WizardForm, QuoteResult, ThemeToggle)
│   │   ├── data/             # Configuración dinámica del formulario (questions.js)
│   │   ├── utils/            # Utilidad de generación de PDF (pdfGenerator.js)
│   │   ├── App.jsx           # Componente base y enrutamiento principal
│   │   └── main.jsx          # Punto de entrada de React
│   ├── package.json          # Dependencias y scripts del frontend
│   └── vite.config.js        # Configuración de empaquetado de Vite
└── README.md                 # Documentación del proyecto
```

---

## Requisitos Previos

- **Node.js** (versión 18 o superior)
- **NPM** o **Yarn**

---

## Configuración y Ejecución

### 1. Servidor Backend (`/backend`)

El servidor actúa como un proxy seguro para interactuar con la API de OpenRouter sin exponer las credenciales en el cliente web.

1. Navega al directorio `/backend`.
2. Instala las dependencias:
   ```bash
   npm install
   # o usando yarn:
   yarn install
   ```
3. Crea un archivo `.env` basado en `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Configura tus variables de entorno en el `.env`:
   - `PORT`: Puerto de escucha del servidor (por defecto `5000`).
   - `OPENROUTER_API_KEY`: Tu clave de API de OpenRouter. Si no se provee o se deja vacía, el servidor se ejecutará en **Modo Demo**, retornando propuestas técnicas estructuradas pero estáticas.
   - `OPENROUTER_MODEL`: Modelo de lenguaje a utilizar (por defecto `openrouter/free` o `google/gemini-2.5-flash` o similar).
5. Inicia el servidor:
   ```bash
   npm start
   # o para desarrollo:
   npm run dev
   ```

### 2. Frontend Cliente (`/frontend`)

El cliente interactivo recopila la información mediante un asistente en pasos estructurados y renderiza/exporta el reporte técnico generado.

1. Navega al directorio `/frontend`.
2. Instala las dependencias:
   ```bash
   npm install
   # o usando yarn:
   yarn install
   ```
3. Configura las variables de entorno si es necesario (puedes crear un archivo `.env` local):
   - `VITE_API_URL`: Dirección URL del servidor backend (por defecto en desarrollo utiliza `http://localhost:5000`).
   - `VITE_OWNER_PHONE`: Número de WhatsApp de destino con código de país (ej. `584146641484`) al cual se enviarán los requerimientos generados.
4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
5. Abre en tu navegador `http://localhost:5173`.

---

## Tecnologías Principales Utilizadas

### Frontend
- **React 18** & **Vite**: Biblioteca principal y empaquetador ultrarrápido.
- **React Router Dom**: Enrutamiento declarativo para la transición de vistas.
- **jsPDF**: Generación en caliente del reporte de propuesta en formato PDF del lado del cliente.
- **Lucide React**: Biblioteca de iconos premium y minimalistas.
- **CSS Vanilla (Custom Variables)**: Implementación de sistema de diseño y soporte nativo de modo claro / modo oscuro.

### Backend
- **Express**: Framework minimalista para servicios REST en Node.js.
- **Cors**: Middleware para control de acceso HTTP.
- **Node-fetch**: Cliente HTTP ligero para el consumo de la API de OpenRouter.

---

## API & OpenAPI Spec

El backend expone un único endpoint documentado en [openapi.yaml](file:///c:/Users/santi/Documents/Proyectos/cotizador-inteligente/backend/openapi.yaml):

- **POST `/api/quote`**:
  Genera la especificación técnica en base a la información del cliente, tipo de proyecto y respuestas.
  - **Request Body**:
    ```json
    {
      "clientInfo": {
        "name": "Juan Pérez",
        "email": "juan@empresa.com",
        "phone": "+34600123456"
      },
      "projectType": "app",
      "responses": [
        {
          "question": "¿Qué características técnicas clave requiere la aplicación?",
          "answer": ["Autenticación", "Pasarela de pagos"]
        }
      ]
    }
    ```
  - **Response (200 OK)**:
    ```json
    {
      "quote": {
        "resumen_ejecutivo": "...",
        "complejidad_estimada": "Alta",
        "desglose_alcance": [...],
        "cronograma": {...},
        "riesgos_y_supuestos": [...]
      },
      "demo": false
    }
    ```

---

## Licencia

Este proyecto está bajo la Licencia MIT.
