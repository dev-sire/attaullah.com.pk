// utils/emailService.ts (or wherever you prefer)
import emailjs from '@emailjs/browser';

// Add these to your .env file
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const sendLetterApprovalEmail = async (
  to: string,
  studentName: string,
  accessToken: string
) => {
  try {
    const letterUrl = `https://sir-attaullah-portfolio.netlify.app/letter?token=${accessToken}`;

    const result = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        to_email: to,
        student_name: studentName,
        letter_url: letterUrl,
      },
      EMAILJS_PUBLIC_KEY
    );

    console.log('✅ Email sent successfully:', result.status);
    return { success: true, result };
  } catch (error) {
    console.error('❌ Email sending failed:', error);
    return { success: false, error };
  }
};