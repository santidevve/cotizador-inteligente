import React, { useState } from 'react';
import { Globe, Cpu, ShoppingBag, ArrowRight, ArrowLeft, User, Mail, Phone } from 'lucide-react';
import { projectTypes, questionsByProjectType } from '../data/questions';

export default function WizardForm({ onSubmit }) {
  const [step, setStep] = useState(1);
  const [clientInfo, setClientInfo] = useState({ name: '', email: '', phone: '' });
  const [projectType, setProjectType] = useState('');
  const [answers, setAnswers] = useState({});

  // Get current project questions
  const currentQuestions = projectType ? questionsByProjectType[projectType] : [];

  // Icon mapper for project type cards
  const renderCardIcon = (iconName) => {
    switch (iconName) {
      case 'Globe': return <Globe size={24} className="logo-icon" />;
      case 'Cpu': return <Cpu size={24} className="logo-icon" />;
      case 'ShoppingBag': return <ShoppingBag size={24} className="logo-icon" />;
      default: return <Globe size={24} className="logo-icon" />;
    }
  };

  // Input Handlers
  const handleClientInfoChange = (e) => {
    const { name, value } = e.target;
    setClientInfo(prev => ({ ...prev, [name]: value }));
  };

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

  const handleTextAnswerChange = (questionId, value) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  // Navigations
  const handleNext = () => {
    if (step < 3) {
      setStep(prev => prev + 1);
    } else {
      // Structure responses format for backend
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

  const handleBack = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    }
  };

  // Validations
  const isStep1Valid = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // Basic phone validation (at least 7 digits, optional leading +)
    const phoneRegex = /^\+?[0-9]{7,15}$/;
    
    return (
      clientInfo.name.trim().length >= 2 &&
      emailRegex.test(clientInfo.email) &&
      phoneRegex.test(clientInfo.phone.replace(/\s+/g, ''))
    );
  };

  const isStep2Valid = () => {
    return projectType !== '';
  };

  const isNextDisabled = () => {
    if (step === 1) return !isStep1Valid();
    if (step === 2) return !isStep2Valid();
    return false; // Step 3 answers are optional text/defaults
  };

  // Progress Bar Details
  const stepPercentage = ((step - 1) / 2) * 80; // maps steps 1, 2, 3 to 0%, 40%, 80% plus margin offsets

  return (
    <div className="quote-card">
      {/* Step Progress Bar */}
      <div className="wizard-progress">
        <div className="progress-line-bg"></div>
        <div 
          className="progress-line-active" 
          style={{ width: `${stepPercentage}%` }}
        ></div>
        
        <div className={`progress-step ${step >= 1 ? 'completed' : ''} ${step === 1 ? 'active' : ''}`}>
          <div className="step-bubble">1</div>
          <span className="step-label">Contacto</span>
        </div>
        
        <div className={`progress-step ${step >= 2 ? 'completed' : ''} ${step === 2 ? 'active' : ''}`}>
          <div className="step-bubble">2</div>
          <span className="step-label">Categoría</span>
        </div>
        
        <div className={`progress-step ${step >= 3 ? 'completed' : ''} ${step === 3 ? 'active' : ''}`}>
          <div className="step-bubble">3</div>
          <span className="step-label">Requerimientos</span>
        </div>
      </div>

      {/* STEP 1: CLIENT INFO */}
      {step === 1 && (
        <div className="form-step-content">
          <h2 className="step-title">Cuéntanos sobre ti</h2>
          <p className="step-subtitle">Ingresa tus datos de contacto para iniciar la cotización personalizada.</p>
          
          <div className="form-group">
            <label className="form-label" htmlFor="name">Nombre Completo</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '16px', top: '15px', color: 'var(--text-tertiary)' }} />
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
              <Mail size={18} style={{ position: 'absolute', left: '16px', top: '15px', color: 'var(--text-tertiary)' }} />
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
              <Phone size={18} style={{ position: 'absolute', left: '16px', top: '15px', color: 'var(--text-tertiary)' }} />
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

      {/* STEP 2: PROJECT TYPE SELECTION */}
      {step === 2 && (
        <div className="form-step-content">
          <h2 className="step-title">¿Qué tipo de proyecto necesitas cotizar?</h2>
          <p className="step-subtitle">Selecciona la categoría que mejor describa tu requerimiento.</p>
          
          <div className="project-type-grid">
            {projectTypes.map(type => (
              <div
                key={type.id}
                onClick={() => setProjectType(type.id)}
                className={`project-type-card ${projectType === type.id ? 'selected' : ''}`}
              >
                <div className="card-icon">{renderCardIcon(type.icon)}</div>
                <h3 className="card-title">{type.title}</h3>
                <p className="card-desc">{type.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STEP 3: DYNAMIC QUESTIONS */}
      {step === 3 && (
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
                  
                  {/* MULTISELECT */}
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

                  {/* SELECT (SINGLE CHOICE) */}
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

                  {/* TEXT INPUT / TEXTAREA */}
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

      {/* NAVIGATION BUTTONS */}
      <div className="wizard-footer">
        <button
          onClick={handleBack}
          className="btn btn-secondary"
          style={{ visibility: step === 1 ? 'hidden' : 'visible' }}
        >
          <ArrowLeft size={18} /> Atrás
        </button>

        <button
          onClick={handleNext}
          disabled={isNextDisabled()}
          className="btn btn-primary"
        >
          {step === 3 ? 'Generar Cotización' : 'Siguiente'} <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
