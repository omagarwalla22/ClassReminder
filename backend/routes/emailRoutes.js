import express from 'express';
import sgMail from '@sendgrid/mail';

const router = express.Router();
if (!process.env.SENDGRID_API_KEY) {
  console.warn('WARN: SENDGRID_API_KEY not set in env (email route will fail).');
} else {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

router.post('/send-email', async (req, res) => {
  try {
    const { to, subject, text, html } = req.body;

    const recipient = to || process.env.DEFAULT_RECIPIENT;
    const fromEmail = process.env.EMAIL_FROM;

    if (!recipient) {
      return res.status(400).json({
        ok: false,
        error: 'No recipient provided and DEFAULT_RECIPIENT not set'
      });
    }

    if (!fromEmail) {
      return res.status(500).json({
        ok: false,
        error: 'EMAIL_FROM not configured on server'
      });
    }

    const msg = {
      to: recipient,
      from: fromEmail,
      subject: subject || 'Class Reminder',
      text: text || '',
      html: html || `<p>${text || 'You have a class soon.'}</p>`
    };

    await sgMail.send(msg);

    return res.json({ ok: true, message: 'Email sent' });
  } catch (err) {
    console.error('[emailRoutes] send-email error:');

    if (err.response && err.response.body) {
      console.error(JSON.stringify(err.response.body, null, 2));
    } else {
      console.error(err);
    }

    return res.status(500).json({
      ok: false,
      message: 'Failed to send email',
      error: err.response?.body || err.message || err
    });
  }
});

export default router;
