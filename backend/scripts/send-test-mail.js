import 'dotenv/config';
import nodemailer from 'nodemailer';

const recipient = process.env.LEAD_TO_EMAIL || process.env.SMTP_USER || 'sales.umiyajigears@gmail.com';
const publicFormOrigin = process.env.PUBLIC_FORM_ORIGIN || 'https://umiyajigearchakkar.com';
const subject = `Website email test - ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`;
const text = [
  'This is a test email from the Umiyaji Gear Chakkar website backend.',
  'If you received this, contact form delivery is working.'
].join('\n');

async function sendViaSmtp() {
  const required = ['SMTP_USER', 'SMTP_PASS'];
  const missing = required.filter((key) => !process.env[key]);

  if (missing.length) {
    throw new Error(`Missing required SMTP environment variables: ${missing.join(', ')}`);
  }

  const transporter = nodemailer.createTransport({
    service: process.env.SMTP_SERVICE || 'gmail',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  await transporter.verify();

  const info = await transporter.sendMail({
    from: `"Umiyaji Gear Chakkar Website" <${process.env.SMTP_USER}>`,
    to: recipient,
    subject,
    text
  });

  return `SMTP sent. Message ID: ${info.messageId}`;
}

async function sendViaFormSubmit() {
  if (process.env.FORMSUBMIT_FALLBACK === 'false') {
    throw new Error('FormSubmit fallback is disabled.');
  }

  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: publicFormOrigin,
      Referer: `${publicFormOrigin}/contact`
    },
    body: JSON.stringify({
      _captcha: 'false',
      _template: 'table',
      _subject: subject,
      name: 'Website Mail Test',
      phone: '9999999999',
      subject,
      message: text
    })
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.success === false) {
    throw new Error(result.message || 'FormSubmit fallback failed.');
  }

  return 'FormSubmit fallback sent.';
}

try {
  console.log(await sendViaSmtp());
} catch (smtpError) {
  console.warn(`SMTP failed: ${smtpError.message}`);
  console.log(await sendViaFormSubmit());
}

console.log(`Test email sent to ${recipient}`);
