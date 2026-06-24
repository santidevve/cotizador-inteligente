import React, { useState } from 'react';
import { Cpu, RefreshCw, AlertCircle } from 'lucide-react';
import ThemeToggle from './components/ThemeToggle';
import WizardForm from './components/WizardForm';
import QuoteResult from './components/QuoteResult';

// Configure API endpoint (can be updated for production deployment)
const API_URL = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api/quote` : 'http://localhost:5000/api/quote';

export default function App() {
  const [clientInfo, setClientInfo] = useState(null);
  const [projectType, setProjectType] = useState(null);
  const [responses, setResponses] = useState(null);
  const [quoteData, setQuoteData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isDemoMode, setIsDemoMode] = useState(false);

  const handleFormSubmit = async (info, type, resps) => {
    setClientInfo(info);
    setProjectType(type);
    setResponses(resps);
    setIsLoading(true);
    setError(null);
    setIsDemoMode(false);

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

      setQuoteData(data.quote);
      setIsDemoMode(!!data.demo);

    } catch (err) {
      console.error('Error generating quote:', err);
      setError(err.message || 'Ocurrió un error inesperado al conectar con el servidor.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setClientInfo(null);
    setProjectType(null);
    setResponses(null);
    setQuoteData(null);
    setError(null);
    setIsLoading(false);
    setIsDemoMode(false);
  };

  return (
    <div className="app-container">
      {/* Header Area */}
      <header className="app-header">
        <div className="logo">
          <Cpu className="logo-icon" size={24} />
          <span>Cotizador.AI</span>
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
            <AlertCircle size={48} style={{ color: 'var(--danger)', marginBottom: '1.5rem' }} />
            <h2 className="step-title" style={{ color: 'var(--danger)' }}>Error de Generación</h2>
            <p className="step-subtitle" style={{ maxWidth: '500px', margin: '0.5rem auto 2rem auto' }}>
              No se pudo conectar con el servidor backend. Asegúrate de que el backend esté ejecutándose localmente en el puerto 5000.
            </p>
            <div style={{ backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '2rem', textAlign: 'left', border: '1px solid var(--border-color)' }}>
              <strong>Detalle técnico:</strong> {error}
            </div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button onClick={handleReset} className="btn btn-secondary">
                Volver al Formulario
              </button>
              <button 
                onClick={() => handleFormSubmit(clientInfo, projectType, responses)} 
                className="btn btn-primary"
              >
                <RefreshCw size={18} /> Reintentar
              </button>
            </div>
          </div>
        )}

        {!isLoading && !error && !quoteData && (
          <WizardForm onSubmit={handleFormSubmit} />
        )}

        {!isLoading && !error && quoteData && (
          <QuoteResult
            clientInfo={clientInfo}
            projectType={projectType}
            responses={responses}
            quoteData={quoteData}
            onReset={handleReset}
          />
        )}
      </main>

      {/* Footer Area */}
      <footer className="app-footer">
        <p>
          Cotizador Inteligente para Proyectos Web © {new Date().getFullYear()}. 
          Desarrollado en React & Node con soporte de OpenRouter para modelos LLM gratuitos.
        </p>
      </footer>
    </div>
  );
}
