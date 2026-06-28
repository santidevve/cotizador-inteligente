import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, ArrowLeft, ArrowRight } from 'lucide-react';
import { questionsByProjectType, projectTypes } from '../data/questions';

/**
 * Componente del formulario Wizard por pasos.
 * Permite capturar la información del cliente (Paso 1) y las especificaciones
 * detalladas del proyecto según su tipo (Paso 2).
 * 
 * @component
 * @param {object} props - Propiedades del componente.
 * @param {Function} props.onSubmit - Callback invocado al finalizar el formulario.
 * @returns {React.ReactElement} Formulario de dos pasos con barra de progreso.
 */
export default function WizardForm({ onSubmit }) {
  const { projectType } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [clientInfo, setClientInfo] = useState({ name: '', email: '', phone: '' });
  const [answers, setAnswers] = useState({});

  // Validate project type
  const typeExists = projectTypes.some(t => t.id === projectType);
  
  React.useEffect(() => {
    if (!typeExists) {
      navigate('/', { replace: true });
    }
  }, [typeExists, navigate]);

  if (!typeExists) return null;

  const currentQuestions = questionsByProjectType[projectType] || [];

  /**
   * Maneja los cambios en los inputs de texto de información del cliente.
   * 
   * @param {React.ChangeEvent<HTMLInputElement>} e - Evento de cambio.
   */
  const handleClientInfoChange = (e) => {
    const { name, value } = e.target;
    setClientInfo(prev => ({ ...prev, [name]: value }));
  };

  /**
   * Registra o actualiza la respuesta del cliente para preguntas de tipo opción
   * simple (select) u opciones múltiples (multiselect).
   * 
   * @param {string} questionId - Identificador de la pregunta.
   * @param {string} value - Valor seleccionado.
   * @param {boolean} [isMulti=false] - Indica si permite selección múltiple.
   */
  const handleSelectAnswer = (questionId, value, isMulti = false) => {
    if (isMulti) {
      const currentList = answers[questionId] || [];
      const updatedList = currentList.includes(value)
        ? currentList.filter(item => item !== value)
        : [...currentList, value];
      setAnswers(prev => ({ ...prev, [questionId]: updatedList }));
    } else {
      setAnswers(prev => ({ ...prev, [questionId]: value }));
    }
  };

  /**
   * Registra el texto libre provisto en las preguntas abiertas.
   * 
   * @param {string} questionId - Identificador de la pregunta.
   * @param {string} value - Texto libre ingresado.
   */
  const handleTextAnswerChange = (questionId, value) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  /**
   * Avanza al paso 2 o, si ya se encuentra en él, recopila todas las respuestas
   * y ejecuta el callback de envío (`onSubmit`).
   */
  const handleNext = () => {
    if (step === 1) {
      setStep(2);
    } else {
      const responsesArray = currentQuestions.map(q => {
        const rawAns = answers[q.id];
        let answerText = 'No especificado';
        
        if (rawAns) {
          if (Array.isArray(rawAns)) {
            answerText = rawAns.length > 0 ? rawAns : 'Ninguna';
          } else {
            answerText = rawAns.trim() !== '' ? rawAns : 'No especificado';
          }
        }
        
        return {
          question: q.label,
          answer: answerText
        };
      });

      onSubmit(clientInfo, projectType, responsesArray);
    }
  };

  /**
   * Retrocede al paso anterior o cancela el formulario volviendo al inicio (Home).
   */
  const handleBack = () => {
    if (step === 2) {
      setStep(1);
    } else {
      navigate('/');
    }
  };

  /**
   * Valida que la información de contacto provista en el paso 1 sea correcta.
   * Verifica la longitud del nombre, el formato de email y el formato internacional de teléfono.
   * 
   * @returns {boolean} True si los campos de contacto son válidos.
   */
  const isStep1Valid = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[0-9]{7,15}$/;
    
    return (
      clientInfo.name.trim().length >= 2 &&
      emailRegex.test(clientInfo.email) &&
      phoneRegex.test(clientInfo.phone.replace(/\s+/g, ''))
    );
  };

  const stepPercentage = step === 1 ? 0 : 100;

  return (
    <div className="quote-card">
      <div className="wizard-progress">
        <div className="progress-line-bg"></div>
        <div className="progress-line-active" style={{ width: `${stepPercentage}%` }}></div>
        
        <div className={`progress-step ${step >= 1 ? 'completed' : ''} ${step === 1 ? 'active' : ''}`}>
          <div className="step-bubble">1</div>
          <span className="step-label">Contacto</span>
        </div>
        
        <div className={`progress-step ${step >= 2 ? 'completed' : ''} ${step === 2 ? 'active' : ''}`}>
          <div className="step-bubble">2</div>
          <span className="step-label">Requerimientos</span>
        </div>
      </div>

      {step === 1 && (
        <div className="form-step-content">
          <h2 className="step-title">Cuéntanos sobre ti</h2>
          <p className="step-subtitle">Ingresa tus datos de contacto para iniciar la cotización personalizada.</p>
          
          <div className="form-group">
            <label className="form-label" htmlFor="name">Nombre Completo</label>
            <div style={{ position: 'relative' }}>
              <User size={18} strokeWidth={1.5} style={{ position: 'absolute', left: '16px', top: '15px', color: 'var(--text-tertiary)' }} />
              <input
                id="name"
                type="text"
                name="name"
                value={clientInfo.name}
                onChange={handleClientInfoChange}
                placeholder="Ej. Juan Pérez"
                className="form-input"
                style={{ paddingLeft: '45px' }}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Correo Electrónico</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} strokeWidth={1.5} style={{ position: 'absolute', left: '16px', top: '15px', color: 'var(--text-tertiary)' }} />
              <input
                id="email"
                type="email"
                name="email"
                value={clientInfo.email}
                onChange={handleClientInfoChange}
                placeholder="Ej. juan@empresa.com"
                className="form-input"
                style={{ paddingLeft: '45px' }}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="phone">WhatsApp (Formato Internacional)</label>
            <div style={{ position: 'relative' }}>
              <Phone size={18} strokeWidth={1.5} style={{ position: 'absolute', left: '16px', top: '15px', color: 'var(--text-tertiary)' }} />
              <input
                id="phone"
                type="tel"
                name="phone"
                value={clientInfo.phone}
                onChange={handleClientInfoChange}
                placeholder="Ej. +34600123456 o +5215512345678"
                className="form-input"
                style={{ paddingLeft: '45px' }}
                required
              />
            </div>
            <p className="question-desc">Necesario para enviarte el archivo PDF de la cotización directamente.</p>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="form-step-content">
          <h2 className="step-title">Especificaciones del Proyecto</h2>
          <p className="step-subtitle">Responde las siguientes preguntas para calcular la cotización.</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {currentQuestions.map((q) => {
              const currentVal = answers[q.id];

              return (
                <div key={q.id} className="form-group">
                  <label className="form-label">{q.label}</label>
                  {q.description && <p className="question-desc" style={{ marginBottom: '0.75rem' }}>{q.description}</p>}
                  
                  {q.type === 'multiselect' && (
                    <div className="options-grid">
                      {q.options.map(option => {
                        const isSelected = Array.isArray(currentVal) && currentVal.includes(option);
                        return (
                          <div
                            key={option}
                            onClick={() => handleSelectAnswer(q.id, option, true)}
                            className={`option-select-card ${isSelected ? 'selected' : ''}`}
                          >
                            <div className="checkbox-indicator">
                              {isSelected && '✓'}
                            </div>
                            <span className="option-label">{option}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {q.type === 'select' && (
                    <div className="options-grid">
                      {q.options.map(option => {
                        const isSelected = currentVal === option;
                        return (
                          <div
                            key={option}
                            onClick={() => handleSelectAnswer(q.id, option, false)}
                            className={`option-select-card ${isSelected ? 'selected' : ''}`}
                          >
                            <div className="radio-indicator">
                              {isSelected && <div style={{ width: '10px', height: '10px', backgroundColor: 'white', borderRadius: '50%' }}></div>}
                            </div>
                            <span className="option-label">{option}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {q.type === 'text' && (
                    <textarea
                      value={currentVal || ''}
                      onChange={(e) => handleTextAnswerChange(q.id, e.target.value)}
                      placeholder={q.placeholder}
                      className="form-input"
                      style={{ minHeight: '120px', resize: 'vertical' }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="wizard-footer">
        <button
          onClick={handleBack}
          className="btn btn-secondary"
        >
          <ArrowLeft size={18} strokeWidth={1.5} /> Atrás
        </button>

        <button
          onClick={handleNext}
          disabled={step === 1 ? !isStep1Valid() : false}
          className="btn btn-primary"
        >
          {step === 2 ? 'Generar Cotización' : 'Siguiente'} <ArrowRight size={18} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
