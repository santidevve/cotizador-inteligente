import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, Cpu, ShoppingBag, ArrowRight } from 'lucide-react';
import { projectTypes } from '../data/questions';

/**
 * Componente de Página de Inicio (Home).
 * Muestra las plantillas de tipo de proyecto disponibles (Web, App, Shopify)
 * y redirige al asistente de preguntas al hacer clic sobre una de ellas.
 * 
 * @component
 * @returns {React.ReactElement} Vista de inicio con la cuadricula de selección.
 */
export default function Home() {
  const navigate = useNavigate();

  /**
   * Renderiza dinámicamente un icono de lucide-react a partir de su nombre.
   * 
   * @param {string} iconName - Nombre del icono de Lucide.
   * @returns {React.ReactElement} Elemento React del icono correspondiente.
   */
  const renderCardIcon = (iconName) => {
    switch (iconName) {
      case 'Globe': return <Globe size={32} strokeWidth={1.5} className="card-icon" />;
      case 'Cpu': return <Cpu size={32} strokeWidth={1.5} className="card-icon" />;
      case 'ShoppingBag': return <ShoppingBag size={32} strokeWidth={1.5} className="card-icon" />;
      default: return <Globe size={32} strokeWidth={1.5} className="card-icon" />;
    }
  };

  return (
    <div className="quote-card" style={{ maxWidth: '900px', textAlign: 'center', padding: '3.5rem 2.5rem' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 className="step-title" style={{ fontSize: '2.5rem', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
          ¡Armemos su requerimiento en un par de minutos!
        </h1>
        <p className="step-subtitle" style={{ fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto' }}>
          Seleccione una de nuestras plantillas para comenzar.
        </p>
      </header>

      <div className="project-type-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', margin: '2rem 0 3rem 0' }}>
        {projectTypes.map((type) => (
          <div
            key={type.id}
            onClick={() => navigate(`/wizard/${type.id}`)}
            className="project-type-card"
            style={{ padding: '2rem 1.5rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1.25rem', height: '100%', justifyContent: 'space-between', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ alignSelf: 'flex-start' }}>{renderCardIcon(type.icon)}</div>
              <div>
                <h3 className="card-title" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{type.title}</h3>
                <p className="card-desc" style={{ fontSize: '0.85rem', lineHeight: '1.5' }}>{type.description}</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent)', fontWeight: '600', fontSize: '0.875rem', marginTop: '1rem' }}>
              Empecemos <ArrowRight size={16} strokeWidth={1.5} />
            </div>
          </div>
        ))}
      </div>

      <footer style={{ color: 'var(--text-tertiary)', fontSize: '0.85rem' }}>
        El proceso tomará menos de 2 minutos. Responder el siguiente formulario nos ayudará a crear la base para el requerimiento de su proyecto.
      </footer>
    </div>
  );
}
