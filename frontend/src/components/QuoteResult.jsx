import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FileText, Send, Download, ArrowLeft, Calendar, ShieldAlert } from 'lucide-react';
import { generateQuotePDF } from '../utils/pdfGenerator';

// Configuración del WhatsApp del Dueño de Negocio
const OWNER_PHONE = import.meta.env.VITE_OWNER_PHONE || '584146641484';

/**
 * Componente que muestra el resultado de la propuesta técnica e integra
 * opciones para exportar a PDF y compartir/contactar por WhatsApp.
 * Consume los datos del estado de la ubicación (location state) o a través de props.
 * 
 * @component
 * @param {object} props - Propiedades del componente.
 * @param {object} [props.clientInfo] - Información básica de contacto.
 * @param {string} [props.projectType] - Tipo de proyecto cotizado.
 * @param {Array<object>} [props.responses] - Preguntas y respuestas recolectadas.
 * @param {object} [props.quoteData] - Propuesta técnica retornada por la API.
 * @param {Function} [props.onReset] - Callback para iniciar una nueva cotización.
 * @returns {React.ReactElement} Vista de la propuesta con resumen, fases y acciones.
 */
export default function QuoteResult({ clientInfo: propsClientInfo, projectType: propsProjectType, responses: propsResponses, quoteData: propsQuoteData, onReset: propsOnReset }) {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state || {};
  const clientInfo = state.clientInfo || propsClientInfo;
  const projectType = state.projectType || propsProjectType;
  const responses = state.responses || propsResponses;
  const quoteData = state.quoteData || propsQuoteData;

  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);

  useEffect(() => {
    if (!quoteData) {
      navigate('/', { replace: true });
    }
  }, [quoteData, navigate]);

  if (!quoteData) return null;

  /**
   * Resetea el flujo y redirige al usuario para realizar una nueva consulta.
   */
  const onReset = () => {
    if (propsOnReset) {
      propsOnReset();
    } else {
      navigate('/');
    }
  };

  const formattedType = projectType === 'web' 
    ? 'Página Web Corporativa' 
    : projectType === 'shopify' 
      ? 'E-commerce Shopify' 
      : 'Aplicación Web a la Medida';

  // Action 1: Local PDF download
  /**
   * Invoca al generador de PDF para compilar localmente la propuesta
   * y desencadena la descarga en el navegador con el nombre del cliente.
   */
  const handleDownloadPDF = () => {
    const doc = generateQuotePDF(clientInfo, projectType, responses, quoteData);
    doc.save(`Especificaciones_${clientInfo.name.replace(/\s+/g, '_')}.pdf`);
  };

  // Action 2: Upload to tmpfiles.org and send to OWNER WhatsApp
  /**
   * Genera el PDF, lo sube temporalmente al servicio público tmpfiles.org
   * y abre una pestaña de WhatsApp Web con un mensaje formateado listo
   * para enviar al dueño del negocio con el enlace de descarga directa.
   * 
   * @returns {Promise<void>}
   */
  const handleSendWhatsAppLink = async () => {
    setIsUploading(true);
    setUploadError(null);
    try {
      // 1. Generate PDF
      const doc = generateQuotePDF(clientInfo, projectType, responses, quoteData);
      const pdfBlob = doc.output('blob');
      
      // 2. Prepare Form Data for tmpfiles.org
      const formData = new FormData();
      formData.append('file', pdfBlob, `Especificaciones_${clientInfo.name.replace(/\s+/g, '_')}.pdf`);
      
      // 3. Upload file
      const uploadRes = await fetch('https://tmpfiles.org/api/v1/upload', {
        method: 'POST',
        body: formData
      });
      
      if (!uploadRes.ok) {
        throw new Error('No se pudo subir el archivo de especificaciones temporal.');
      }
      
      const uploadData = await uploadRes.json();
      
      if (uploadData.status !== 'success' || !uploadData.data?.url) {
        throw new Error('La respuesta del servidor de almacenamiento no fue válida.');
      }
      
      const rawUrl = uploadData.data.url;
      const downloadUrl = rawUrl.replace('tmpfiles.org/', 'tmpfiles.org/dl/');

      // 4. Construct WhatsApp click-to-chat to the OWNER
      const cleanOwnerPhone = OWNER_PHONE.replace(/[^0-9]/g, '');
      const textMessage = `¡Hola! Acabo de cotizar mi proyecto *${formattedType}* a traves de su sitio web. 

Aquí tienes el documento PDF de especificaciones y fases conceptuales:
${downloadUrl}

*Mis datos de contacto:*
- *Nombre:* ${clientInfo.name}
- *Email:* ${clientInfo.email}
- *WhatsApp:* ${clientInfo.phone}

Quedo a la espera de sus comentarios para conversar sobre el presupuesto y los siguientes pasos.`;

      const whatsappUrl = `https://wa.me/${cleanOwnerPhone}?text=${encodeURIComponent(textMessage)}`;
      
      // Open WhatsApp
      window.open(whatsappUrl, '_blank');
      
    } catch (err) {
      console.error('Error al subir PDF para WhatsApp:', err);
      setUploadError('Ocurrió un error al subir el PDF. Por favor, descarga la propuesta y utiliza la opción de "Descargar y Adjuntar".');
    } finally {
      setIsUploading(false);
    }
  };

  // Action 3: Download PDF + open WhatsApp for manual drag and drop (To OWNER)
  /**
   * Descarga el PDF localmente y abre un chat de WhatsApp con un mensaje
   * instructivo para adjuntar el archivo de forma manual.
   */
  const handleDownloadAndAttachWhatsApp = () => {
    // 1. Download PDF
    handleDownloadPDF();
    
    // 2. Open WhatsApp click-to-chat to the OWNER
    const cleanOwnerPhone = OWNER_PHONE.replace(/[^0-9]/g, '');
    const textMessage = `¡Hola! Acabo de cotizar un proyecto de *${formattedType}* en la plataforma. 

Te adjunto a continuación el documento de especificaciones técnicas y fases conceptuales en PDF (lo he descargado localmente).

*Mis datos de contacto:*
- *Nombre:* ${clientInfo.name}
- *Email:* ${clientInfo.email}
- *WhatsApp:* ${clientInfo.phone}

Quedo a la espera de tus comentarios para conversar sobre el presupuesto y los siguientes pasos.`;

    const whatsappUrl = `https://wa.me/${cleanOwnerPhone}?text=${encodeURIComponent(textMessage)}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="quote-card" style={{ maxWidth: '900px' }}>
      <div className="results-header">
        <div className="results-title-area">
          <button onClick={onReset} className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', marginBottom: '0.75rem' }}>
            <ArrowLeft size={14} strokeWidth={1.5} /> Nueva Cotización
          </button>
          <h2>Propuesta Técnica Generada</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            Preparada para: <strong>{clientInfo.name}</strong> • {clientInfo.email}
          </p>
        </div>
      </div>

      {uploadError && (
        <div style={{ backgroundColor: 'var(--accent-light)', borderLeft: '4px solid var(--danger)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <ShieldAlert size={20} strokeWidth={1.5} style={{ color: 'var(--danger)', flexShrink: 0 }} />
          <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{uploadError}</span>
        </div>
      )}

      <div className="quote-grid">
        {/* Main breakdown details */}
        <div className="quote-main-content">
          {/* Executive Summary */}
          <div className="panel">
            <h3 className="panel-title">
              <FileText size={18} strokeWidth={1.5} style={{ color: 'var(--accent)' }} /> Resumen Ejecutivo de Requerimientos
            </h3>
            <p className="resumen-text">{quoteData.resumen_ejecutivo}</p>
          </div>

          {/* Scope Breakdown */}
          <div className="panel">
            <h3 className="panel-title">
              <Calendar size={18} strokeWidth={1.5} style={{ color: 'var(--accent)' }} /> Fases Conceptuales del Proyecto
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {quoteData.desglose_alcance.map((fase, index) => (
                <div key={index} className="phase-item">
                  <div className="phase-header">
                    <span className="phase-name">{fase.fase}</span>
                    <span className="phase-duration">{fase.duracion_semanas} {fase.duracion_semanas === 1 ? 'semana' : 'semanas'}</span>
                  </div>
                  <p className="phase-desc">{fase.descripcion || fase.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Chronogram */}
          <div className="panel">
            <h3 className="panel-title">
              <Calendar size={18} strokeWidth={1.5} style={{ color: 'var(--success)' }} /> Cronograma e Hitos de Entrega
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
              {quoteData.cronograma.hitos.map((hito, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'baseline' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--accent)', backgroundColor: 'var(--accent-light)', padding: '2px 8px', borderRadius: '4px', whiteSpace: 'nowrap' }}>
                    Semana {hito.semana}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                    {hito.hito}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Assumptions */}
          <div className="panel">
            <h3 className="panel-title" style={{ color: 'var(--text-secondary)' }}>
              <ShieldAlert size={18} strokeWidth={1.5} /> Consideraciones y Supuestos
            </h3>
            <ul style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {quoteData.riesgos_y_supuestos.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Action Panel Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="financial-card" style={{ border: '2px solid var(--border-color)', background: 'var(--bg-secondary)' }}>
            <span className="price-title">Resumen de Propuesta</span>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', margin: '0.5rem 0', textAlign: 'left' }}>
              <div style={{ fontSize: '0.9rem' }}>
                Complejidad: <strong style={{ color: quoteData.complejidad_estimada?.toLowerCase() === 'alta' ? 'var(--danger)' : quoteData.complejidad_estimada?.toLowerCase() === 'media' ? 'var(--warning)' : 'var(--success)' }}>
                  {quoteData.complejidad_estimada || 'Media'}
                </strong>
              </div>
              <div style={{ fontSize: '0.9rem' }}>
                Duración: <strong>{quoteData.cronograma.duracion_total_semanas} semanas</strong>
              </div>
              <div style={{ fontSize: '0.9rem' }}>
                Fases delineadas: <strong>{quoteData.desglose_alcance.length}</strong>
              </div>
            </div>

            <div style={{ height: '1px', backgroundColor: 'var(--border-color)', margin: '1rem 0' }}></div>

            <span className="price-title" style={{ marginBottom: '0.5rem' }}>Contactar y Enviar</span>

            <div className="actions-grid">
              <button 
                onClick={handleSendWhatsAppLink} 
                disabled={isUploading}
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                <Send size={18} strokeWidth={1.5} /> {isUploading ? 'Subiendo Propuesta...' : 'Contactar por WhatsApp'}
              </button>
              
              <button 
                onClick={handleDownloadAndAttachWhatsApp}
                className="btn btn-secondary"
                style={{ width: '100%', borderColor: 'var(--success)', color: 'var(--success)' }}
              >
                <Download size={18} strokeWidth={1.5} /> Descargar y Enviar por WhatsApp
              </button>

              <button 
                onClick={handleDownloadPDF} 
                className="btn btn-secondary" 
                style={{ width: '100%' }}
              >
                <Download size={18} strokeWidth={1.5} /> Descargar PDF Local
              </button>
            </div>
            
            <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: '0.5rem', lineHeight: '1.3', textAlign: 'left' }}>
              Al hacer clic en <strong>Contactar</strong>, se abrirá un chat de WhatsApp directo con nuestro equipo para enviarnos tu propuesta de requerimientos en PDF y recibir una cotización formalizada.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
