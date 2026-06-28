import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { RefreshCw, AlertCircle } from 'lucide-react';
import ThemeToggle from './components/ThemeToggle';
import Home from './components/Home';
import WizardForm from './components/WizardForm';
import QuoteResult from './components/QuoteResult';

const API_URL = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}/api/quote` 
  : (import.meta.env.PROD ? '/api/quote' : 'http://localhost:5000/api/quote');

/**
 * Componente interno que maneja el estado principal del asistente de cotizaciones,
 * gestiona las peticiones de envío hacia la API y define la estructura visual base de la app.
 * Utiliza react-router-dom para la navegación interna.
 * 
 * @component
 * @returns {React.ReactElement} Estructura del layout con cabecera, enrutamiento y pie de página.
 */
function AppContent() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastSubmission, setLastSubmission] = useState(null);

  /**
   * Maneja el envío de las respuestas recopiladas en el formulario hacia el servidor backend.
   * Administra el estado de carga (`isLoading`), de errores (`error`),
   * y redirige al usuario a la página de propuesta técnica en caso de éxito.
   * 
   * @param {object} info - Datos personales del cliente (nombre, email, teléfono).
   * @param {string} type - Tipo de proyecto elegido ('web' | 'shopify' | 'app').
   * @param {Array<object>} resps - Respuestas completas del formulario.
   * @returns {Promise<void>}
   */
  const handleFormSubmit = async (info, type, resps) => {
    setLastSubmission({ info, type, resps });
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          clientInfo: info,
          projectType: type,
          responses: resps
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Error en el servidor proxy: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }

      // Navigate to /propuesta passing results in location state
      navigate('/propuesta', { 
        state: { 
          clientInfo: info, 
          projectType: type, 
          responses: resps, 
          quoteData: data.quote 
        } 
      });

    } catch (err) {
      console.error('Error generating quote:', err);
      setError(err.message || 'Ocurrió un error inesperado al conectar con el servidor.');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Intenta reenviar el último conjunto de datos recopilados en caso de falla de conexión.
   */
  const handleRetry = () => {
    if (lastSubmission) {
      handleFormSubmit(lastSubmission.info, lastSubmission.type, lastSubmission.resps);
    }
  };

  /**
   * Restablece el estado de error y carga, y redirige al usuario al inicio.
   */
  const handleReset = () => {
    setError(null);
    setIsLoading(false);
    navigate('/');
  };

  return (
    <div className="app-container">
      {/* Header Area */}
      <header className="app-header">
        <div className="logo" style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
          <img src="./src/assets/logo.png" alt="Logo" className="logo-icon" width={48} height={48}/>
          <span>Requerimiento.ia</span>
        </div>
        <ThemeToggle />
      </header>

      {/* Main Content Area */}
      <main className="app-main">
        {isLoading && (
          <div className="quote-card loading-container">
            <div className="spinner"></div>
            <h2 className="loading-title">Elaborando Propuesta Técnica</h2>
            <p className="loading-text">
              Nuestra inteligencia artificial está estructurando la propuesta, definiendo las fases de desarrollo y calculando el costo estimado en base a tus especificaciones...
            </p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
              Esto tomará de 2 a 5 segundos.
            </p>
          </div>
        )}

        {error && !isLoading && (
          <div className="quote-card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
            <AlertCircle size={48} strokeWidth={1.5} style={{ color: 'var(--danger)', marginBottom: '1.5rem' }} />
            <h2 className="step-title" style={{ color: 'var(--danger)' }}>Error de Generación</h2>
            <p className="step-subtitle" style={{ maxWidth: '500px', margin: '0.5rem auto 2rem auto' }}>
              No se pudo conectar con el servidor backend. Asegúrate de que el backend esté ejecutándose correctamente.
            </p>
            <div style={{ backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '2rem', textAlign: 'left', border: '1px solid var(--border-color)' }}>
              <strong>Detalle técnico:</strong> {error}
            </div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button onClick={handleReset} className="btn btn-secondary">
                Volver al Inicio
              </button>
              <button 
                onClick={handleRetry} 
                className="btn btn-primary"
              >
                <RefreshCw size={18} strokeWidth={1.5} /> Reintentar
              </button>
            </div>
          </div>
        )}

        {!isLoading && !error && (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/wizard/:projectType" element={<WizardForm onSubmit={handleFormSubmit} />} />
            <Route path="/propuesta" element={<QuoteResult />} />
            <Route path="*" element={<Home />} />
          </Routes>
        )}
      </main>

      {/* Footer Area */}
      <footer className="app-footer">
        <p>
          Pontiles Solutions. Todos los derechos reservados. © {new Date().getFullYear()}. 
        </p>
      </footer>
    </div>
  );
}

/**
 * Componente raíz de la aplicación.
 * Provee el contexto del enrutador HTML5 (BrowserRouter) para el funcionamiento de las rutas.
 * 
 * @component
 * @returns {React.ReactElement} Enrutador con el componente AppContent.
 */
export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
