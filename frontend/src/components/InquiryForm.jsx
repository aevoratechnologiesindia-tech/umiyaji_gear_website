import { useState } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE || '';

export default function InquiryForm({ endpoint = '/api/contact', mode = 'contact' }) {
  const [status, setStatus] = useState('');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('Sending...');

    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, type: mode })
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setStatus('Inquiry received. Our team will contact you soon.');
      setForm({ name: '', phone: '', company: '', subject: '', message: '' });
    } catch (error) {
      setStatus('Unable to submit right now. Please call or WhatsApp us.');
    }
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Name
          <input name="name" value={form.name} onChange={updateField} required />
        </label>
        <label>
          Phone
          <input name="phone" value={form.phone} onChange={updateField} required />
        </label>
      </div>
      <div className="form-row">
        <label>
          Company
          <input name="company" value={form.company} onChange={updateField} />
        </label>
      </div>
      <label>
        Requirement
        <input name="subject" value={form.subject} onChange={updateField} required />
      </label>
      <label>
        Details
        <textarea name="message" value={form.message} onChange={updateField} rows="5" required />
      </label>
      <button className="primary-button" type="submit">Submit Inquiry</button>
      {status && <p className="form-status">{status}</p>}
    </form>
  );
}
