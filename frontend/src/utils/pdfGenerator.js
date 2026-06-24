import { jsPDF } from 'jspdf';

export const generateQuotePDF = (clientInfo, projectType, responses, quoteData) => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - (margin * 2);

  let y = 20;

  // Colors
  const primaryColor = [15, 32, 67]; // Navy Slate
  const secondaryColor = [26, 115, 232]; // Blue Accent
  const textColor = [51, 65, 85]; // Dark Grey
  const lightGrey = [241, 245, 249]; // Background panels
  const borderGrey = [226, 232, 240];

  // Helper: check page break
  const checkPageBreak = (heightNeeded) => {
    if (y + heightNeeded > pageHeight - 20) {
      doc.addPage();
      y = 20;
      drawHeaderAndFooter();
    }
  };

  // Helper: Draw Header and Footer on each page
  const drawHeaderAndFooter = () => {
    // Top border line
    doc.setFillColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.rect(0, 0, pageWidth, 4, 'F');

    // Footer
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text('Propuesta conceptual generada de forma inteligente via LLM Engine • Cotizador.AI', margin, pageHeight - 10);
    doc.text(`Página ${doc.internal.getNumberOfPages()}`, pageWidth - margin - 15, pageHeight - 10);
  };

  // Helper: draw section title
  const drawSectionTitle = (title) => {
    checkPageBreak(15);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text(title, margin, y);
    y += 4;
    
    // Draw underline
    doc.setFillColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.rect(margin, y, 20, 1, 'F');
    y += 8;
  };

  // Helper: write wrapped text block
  const writeParagraph = (text, fontSize = 10, fontStyle = 'normal', color = textColor, lineSpacing = 5) => {
    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    
    const lines = doc.splitTextToSize(text, contentWidth);
    const heightNeeded = lines.length * lineSpacing;
    checkPageBreak(heightNeeded);
    
    for (let i = 0; i < lines.length; i++) {
      doc.text(lines[i], margin, y);
      y += lineSpacing;
    }
  };

  // --- PAGE 1: COVER & CLIENT INFO ---
  // Initial page setup
  drawHeaderAndFooter();

  // Logo / Header Panel
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(margin, y, contentWidth, 35, 'F');
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(255, 255, 255);
  doc.text('PROPUESTA DE PROYECTO', margin + 8, y + 16);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(148, 163, 184);
  const typeText = projectType === 'web' ? 'PÁGINA WEB CORPORATIVA' : projectType === 'shopify' ? 'E-COMMERCE SHOPIFY' : 'APLICACIÓN WEB A LA MEDIDA';
  doc.text(typeText, margin + 8, y + 25);
  y += 48;

  // Metadata Panel (Client & Project details)
  doc.setFillColor(lightGrey[0], lightGrey[1], lightGrey[2]);
  doc.setDrawColor(borderGrey[0], borderGrey[1], borderGrey[2]);
  doc.rect(margin, y, contentWidth, 38, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text('INFORMACIÓN DE LA PROPUESTA', margin + 6, y + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(textColor[0], textColor[1], textColor[2]);
  doc.text(`Cliente: ${clientInfo.name}`, margin + 6, y + 16);
  doc.text(`Email: ${clientInfo.email}`, margin + 6, y + 23);
  doc.text(`Teléfono: ${clientInfo.phone}`, margin + 6, y + 30);

  const currentDate = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  doc.text(`Fecha de Emisión: ${currentDate}`, margin + contentWidth - 75, y + 16);
  doc.text(`Complejidad: ${quoteData.complejidad_estimada || 'Media'}`, margin + contentWidth - 75, y + 23);
  doc.text('Tipo: Especificación de Requerimientos', margin + contentWidth - 75, y + 30);
  y += 50;

  // Executive Summary
  drawSectionTitle('Resumen Ejecutivo');
  writeParagraph(quoteData.resumen_ejecutivo, 10, 'normal', textColor, 5);
  y += 10;

  // Scope Breakdown
  drawSectionTitle('Desglose del Alcance y Fases Conceptuales');
  
  quoteData.desglose_alcance.forEach((fase, idx) => {
    checkPageBreak(25);
    
    // Draw Phase title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text(`${fase.fase} (${fase.duracion_semanas} ${fase.duracion_semanas === 1 ? 'semana' : 'semanas'})`, margin, y);
    y += 5;

    // Draw Phase description
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(textColor[0], textColor[1], textColor[2]);
    const lines = doc.splitTextToSize(fase.description || fase.descripcion, contentWidth);
    for (let i = 0; i < lines.length; i++) {
      checkPageBreak(5);
      doc.text(lines[i], margin, y);
      y += 4.5;
    }
    y += 4; // space between phases
  });
  y += 6;

  // Chronogram & Milestones
  drawSectionTitle('Cronograma e Hitos Clave');
  writeParagraph(`La duración estimada total del proyecto es de aproximadamente ${quoteData.cronograma.duracion_total_semanas} semanas. A continuación se desglosan los hitos de entrega propuestos:`, 9, 'normal', textColor, 4.5);
  y += 4;

  quoteData.cronograma.hitos.forEach((hito) => {
    checkPageBreak(10);
    
    // Draw bullet point
    doc.setFillColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.circle(margin + 2, y - 1, 1.2, 'F');
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text(`Semana ${hito.semana}:`, margin + 6, y);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(textColor[0], textColor[1], textColor[2]);
    const timeLabelWidth = doc.getTextWidth(`Semana ${hito.semana}: `);
    doc.text(hito.hito, margin + 6 + timeLabelWidth, y);
    y += 6;
  });
  y += 6;

  // Risks & Assumptions
  drawSectionTitle('Supuestos y Consideraciones');
  
  quoteData.riesgos_y_supuestos.forEach((riesgo) => {
    checkPageBreak(12);
    
    // Draw bullet point
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(margin + 1, y - 2, 2, 2, 'F');
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(textColor[0], textColor[1], textColor[2]);
    
    const lines = doc.splitTextToSize(riesgo, contentWidth - 8);
    for (let i = 0; i < lines.length; i++) {
      checkPageBreak(5);
      doc.text(lines[i], margin + 6, y);
      y += 4.5;
    }
    y += 3;
  });

  return doc;
};
