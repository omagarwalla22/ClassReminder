import sgMail from '@sendgrid/mail';

/**
 * Send reminder email
 * @param {string} to - recipient email
 * @param {string} subject - email subject
 * @param {string} htmlContent - email body HTML
 */
export async function sendReminderEmail({ to, subject, htmlContent }) {
  const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
  const FROM = process.env.EMAIL_FROM || process.env.DEFAULT_RECIPIENT;

  if (!SENDGRID_API_KEY) {
    throw new Error('Missing SENDGRID_API_KEY in environment');
  }

  sgMail.setApiKey(SENDGRID_API_KEY);

  const msg = {
    to,
    from: FROM,
    subject,
    html: htmlContent,
  };

  try {
    const [response] = await sgMail.send(msg);
    console.log('Email sent successfully:', response.statusCode);
    return response;
  } catch (error) {
    console.error('Error sending email:', error);
    if (error.response) {
      console.error(error.response.body);
    }
    throw error;
  }
}
