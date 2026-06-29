'use server';
import nodemailer from 'nodemailer';
import { jsPDF } from 'jspdf';

export async function sendEmailAction(formData: FormData) {
  const name = formData.get('user_name');
  const phone = formData.get('user_phone');
  const email = formData.get('user_email');
  const service = formData.get('service_type');
  const message = formData.get('message');

  // --- PASTE YOUR BASE64 STRING BETWEEN THE QUOTES BELOW ---
  const logoBase64 ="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"; 
  // ---------------------------------------------------------

  // 1. GENERATE PROFESSIONAL PDF
  const doc = new jsPDF();
  const navy = [0, 31, 63];
  const red = [220, 38, 38];

  // Header Background (Dark Blue Bar)
  doc.setFillColor(navy[0], navy[1], navy[2]);
  doc.rect(0, 0, 210, 45, 'F');
  
  // Render Logo if the string is provided
  if (logoBase64) {
    try {
      // Positioned at x=15, y=10 with width=30, height=20
      doc.addImage(logoBase64, 'PNG', 15, 10, 30, 20); 
    } catch (e) {
      console.error("PDF Logo Render Error:", e);
    }
  }

  // Header Text
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  doc.text("BILAL & CO.", 50, 24);
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("MOVING PAKISTAN FORWARD", 50, 32);

  // Inquiry Title
  doc.setTextColor(navy[0], navy[1], navy[2]);
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("OFFICIAL SERVICE INQUIRY", 20, 65);
  
  // Decorative Red Line
  doc.setDrawColor(red[0], red[1], red[2]);
  doc.setLineWidth(1);
  doc.line(20, 70, 80, 70);

  // Data Section
  doc.setFontSize(12);
  doc.setTextColor(50);
  const startY = 85;
  const rowHeight = 12;
  
  const inquiryData = [
    ["Client Name:", name],
    ["Phone Number:", phone],
    ["Email Address:", email],
    ["Service Requested:", service],
    ["Date Received:", new Date().toLocaleString()]
  ];

  inquiryData.forEach((row, i) => {
    doc.setFont("helvetica", "bold");
    doc.text(String(row[0]), 20, startY + (i * rowHeight));
    doc.setFont("helvetica", "normal");
    doc.text(String(row[1]), 75, startY + (i * rowHeight));
  });

  // Client Message Box
  doc.setFillColor(248, 249, 250);
  doc.rect(20, 150, 170, 45, 'F');
  doc.setFont("helvetica", "bold");
  doc.text("CLIENT MESSAGE:", 25, 160);
  doc.setFont("helvetica", "normal");
  const splitMsg = doc.splitTextToSize(String(message), 160);
  doc.text(splitMsg, 25, 170);

  // Footer
  doc.setFontSize(9);
  doc.setTextColor(150);
  doc.text("Head Office: Office #808, Park Avenue, Shahrah-e-Faisal, Karachi.", 105, 280, { align: "center" });
  doc.text("www.bilalandco.net | Info@bilalandco.net", 105, 287, { align: "center" });

  const pdfBuffer = Buffer.from(doc.output('arraybuffer'));

  // 2. CONFIGURE EMAIL TRANSPORTER
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false, // TLS
    auth: { 
        user: process.env.SMTP_USER, 
        pass: process.env.SMTP_PASS 
    },
    tls: { rejectUnauthorized: false }
  });

  try {
    // A. SEND TO BILAL & CO (With PDF)
    await transporter.sendMail({
      from: `"Web Inquiry" <${process.env.SMTP_USER}>`,
      to: "Info@bilalandco.net",
      subject: `NEW LEAD: ${name} (${service})`,
      text: `A new inquiry has been submitted by ${name}. Details are attached in the PDF.`,
      attachments: [{ filename: `BilalCo_Lead_${name}.pdf`, content: pdfBuffer }]
    });

    // B. SEND AUTO-REPLY TO CLIENT
    await transporter.sendMail({
      from: `"Bilal & Co. Logistics" <${process.env.SMTP_USER}>`,
      to: String(email),
      subject: "We have received your inquiry",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #f0f0f0; padding: 20px;">
          <div style="background-color: #001F3F; color: white; padding: 15px; text-align: center;">
            <h2>BILAL & CO.</h2>
          </div>
          <div style="padding: 20px; color: #333; line-height: 1.5;">
            <p>Dear ${name},</p>
            <p>Thank you for reaching out to <b>Bilal & Co.</b> Regarding your inquiry for <b>${service}</b>, our team is currently processing your request.</p>
            <p>An expert will contact you shortly with the information you need.</p>
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
            <p style="font-size: 12px; color: #888;">This is an automated response. Please do not reply directly to this email.</p>
          </div>
        </div>
      `
    });

    return { success: true };
  } catch (error) {
    console.error("Email processing failed:", error);
    return { success: false };
  }
}