from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet
import io

def generate_patient_pdf(case_data: dict) -> io.BytesIO:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter)
    styles = getSampleStyleSheet()
    elements = []
    
    # Title
    elements.append(Paragraph("ResistAI - Patient Antibiogram Report", styles['Title']))
    elements.append(Spacer(1, 12))
    
    # Patient Info
    elements.append(Paragraph(f"<b>Patient ID:</b> {case_data.get('patient_identifier', 'N/A')}", styles['Normal']))
    elements.append(Paragraph(f"<b>Age/Gender:</b> {case_data.get('age')} / {case_data.get('gender')}", styles['Normal']))
    elements.append(Paragraph(f"<b>Location:</b> {case_data.get('location')}", styles['Normal']))
    elements.append(Paragraph(f"<b>Infection Type:</b> {case_data.get('infection_type')}", styles['Normal']))
    elements.append(Paragraph(f"<b>Identified Pathogen:</b> {case_data.get('bacteria_name')}", styles['Normal']))
    elements.append(Spacer(1, 12))
    
    # Antibiogram Table
    elements.append(Paragraph("Predicted Antibiogram (Resistance Probabilities)", styles['Heading2']))
    table_data = [["Antibiotic", "Resistance Probability (%)", "Risk Level"]]
    res_probs = case_data.get("prediction_results", {})
    
    for abx, res in res_probs.items():
        if res < 30:
            risk = "Low"
        elif res < 60:
            risk = "Moderate"
        else:
            risk = "High"
        table_data.append([abx, f"{res}%", risk])
        
    t = Table(table_data)
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.grey),
        ('TEXTCOLOR', (0,0), (-1,0), colors.whitesmoke),
        ('ALIGN', (0,0), (-1,-1), 'CENTER'),
        ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
        ('BOTTOMPADDING', (0,0), (-1,0), 12),
        ('BACKGROUND', (0,1), (-1,-1), colors.lightgrey),
        ('GRID', (0,0), (-1,-1), 1, colors.black)
    ]))
    elements.append(t)
    elements.append(Spacer(1, 12))
    
    # Recommendations
    elements.append(Paragraph("AI Recommendations", styles['Heading2']))
    for rec in case_data.get("recommendations", []):
        text = f"<b>{rec['antibiotic']}</b> | Confidence: {rec['confidence']}% | Category: {rec['aware_category']}<br/>Rationale: {rec['rationale']}"
        elements.append(Paragraph(text, styles['Normal']))
        elements.append(Spacer(1, 6))
        
    # Scores
    elements.append(Spacer(1, 12))
    elements.append(Paragraph(f"<b>MDRO Risk Probability:</b> {case_data.get('mdro_risk_probability')}%", styles['Normal']))
    elements.append(Paragraph(f"<b>Stewardship Score:</b> {case_data.get('stewardship_score')}/100", styles['Normal']))
    
    doc.build(elements)
    buffer.seek(0)
    return buffer
