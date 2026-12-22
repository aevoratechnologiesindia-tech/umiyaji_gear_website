import { useState } from 'react';
import { AlertTriangle, BadgeCheck, Camera, CheckCircle2, Clock, MessageCircle, Navigation, Phone, Send, Settings, Wrench } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

const API_BASE = import.meta.env.VITE_API_BASE || '';
const empty = { name: '', phone: '', company: '', location: '', requirementType: '', subject: '', message: '' };
const salesPhone = '+91 94294 00690';
const salesPhoneHref = 'tel:+919429400690';
const salesPhone2 = '+91 95376 55937';
const salesPhone2Href = 'tel:+919537655937';
const supportPhone = '+91 98251 55937';
const workshopAddress = '4 - Gulabwdi, Opp. Giriraj Enterprise, Umakant Pandit Udhyognagar, Mavdi Plot, Rajkot - 360004';
const mapQuery = encodeURIComponent('22.2754536,70.7884674');
const mapLink = 'https://www.google.com/maps/place/22%C2%B016%2731.6%22N+70%C2%B047%2718.5%22E/@22.2754536,70.7858925,17z/data=!3m1!4b1!4m4!3m3!8m2!3d22.2754536!4d70.7884674?hl=en&entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D';
const whatsappPhoto = 'https://wa.me/919429400690?text=Hello%20Umiyaji%20Gear%20Chakkar%2C%20I%20want%20to%20send%20gearbox%20or%20gear%20photos%20for%20quotation.';
const leadEmail = 'sales.umiyajigears@gmail.com';

function FieldLabel({ children, required = false }) {
  return (
    <span className="text-sm font-extrabold text-bluebrand">
      {children} {required && <span className="text-accentred">*</span>}
    </span>
  );
}

async function sendFallbackEmail(payload) {
  const response = await fetch(`https://formsubmit.co/ajax/${leadEmail}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      _captcha: 'false',
      _template: 'table',
      _subject: `New Contact Inquiry - ${payload.name || payload.phone}`,
      leadType: 'Contact Inquiry',
      name: payload.name,
      phone: payload.phone,
      company: payload.company,
      location: payload.location,
      subject: payload.subject,
      message: payload.message,
      source: window.location.href
    })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.success === false) throw new Error(result.message || 'Fallback email failed');
}

export default function Contact() {
  const { content } = useLanguage();
  const [form, setForm] = useState(() => ({
    ...empty,
    requirementType: content.contact.requirementTypes.gearboxRepair
  }));
  const [status, setStatus] = useState('');

  const requirementTypes = [
    [content.contact.requirementTypes.newGear, Settings],
    [content.contact.requirementTypes.gearboxRepair, Wrench],
    [content.contact.requirementTypes.fitting, CheckCircle2],
    [content.contact.requirementTypes.maintenance, Clock],
    [content.contact.requirementTypes.emergency, AlertTriangle]
  ];

  const processSteps = content.contact.processSteps;
  const trustSignals = [
    [BadgeCheck, content.contact.trustSignals[0]],
    [Wrench, content.contact.trustSignals[1]],
    [Settings, content.contact.trustSignals[2]]
  ];

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function chooseRequirement(requirementType) {
    setForm((current) => ({
      ...current,
      requirementType,
      subject: current.subject || requirementType
    }));
  }

  async function submit(event) {
    event.preventDefault();
    setStatus(content.form.sending);
    const payload = { ...form, subject: `${form.requirementType} - ${form.subject}`, type: 'contact' };
    try {
      const response = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error('Failed');
      setStatus(content.form.sent);
      setForm(() => ({
        ...empty,
        requirementType: content.contact.requirementTypes.gearboxRepair
      }));
    } catch {
      try {
        await sendFallbackEmail(payload);
        setStatus(content.form.sent);
        setForm(() => ({
          ...empty,
          requirementType: content.contact.requirementTypes.gearboxRepair
        }));
      } catch {
        setStatus(content.form.error);
      }
    }
  }

  return (
    <>
      <section className="blueprint-surface border-b border-white/70 py-8 md:py-12">
        <div className="container-industrial">
          <div className="mb-5 grid gap-3 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="premium-kicker">{content.contact.eyebrow}</p>
              <h1 className="mt-5 max-w-4xl text-4xl font-black uppercase leading-tight text-bluebrand md:text-5xl">
                {content.contact.title}
              </h1>
            </div>
            <div className="flex flex-wrap gap-2">
              <a className="btn-primary w-fit" href={salesPhoneHref}>
                <Phone size={18} /> {content.header.sales}: {salesPhone}
              </a>
              <a className="btn-primary w-fit" href={salesPhone2Href}>
                <Phone size={18} /> {content.header.sales}: {salesPhone2}
              </a>
            </div>
          </div>

          <div className="mx-auto max-w-5xl">
            <form className="rounded-[1.1rem] border border-white/80 bg-white p-5 shadow-[0_18px_54px_rgba(37,43,139,0.12)] md:p-7" onSubmit={submit}>
              <div className="flex flex-col justify-between gap-3 border-b border-bluebrand/10 pb-5 md:flex-row md:items-end">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-accentred">{content.contact.inquiryType}</p>
                  <h2 className="mt-1 text-2xl font-black uppercase text-bluebrand">{content.contact.inquiryTitle}</h2>
                </div>
                <p className="max-w-md text-sm font-bold leading-6 text-steel">{content.contact.inquiryText}</p>
              </div>

              <div className="mt-5 grid gap-2 rounded-xl border border-bluebrand/10 bg-softmint/45 p-2 md:grid-cols-2 lg:grid-cols-4">
                <a className="inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-white px-2.5 text-[12px] font-black uppercase text-bluebrand transition hover:text-accentred xl:text-[13px]" href={salesPhoneHref}>
                  <Phone className="shrink-0 text-geargreen" size={16} />
                  {content.header.sales} {salesPhone}
                </a>
                <a className="inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-white px-2.5 text-[12px] font-black uppercase text-bluebrand transition hover:text-accentred xl:text-[13px]" href={salesPhone2Href}>
                  <Phone className="shrink-0 text-geargreen" size={16} />
                  {content.header.sales} {salesPhone2}
                </a>
                <a className="inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-white px-2.5 text-[12px] font-black uppercase text-bluebrand transition hover:text-accentred xl:text-[13px]" href="tel:+919825155937">
                  <Phone className="shrink-0 text-geargreen" size={16} />
                  {content.header.support} {supportPhone}
                </a>
                <a className="inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-white px-2.5 text-[12px] font-black uppercase text-bluebrand transition hover:text-accentred xl:text-[13px]" href={whatsappPhoto} target="_blank" rel="noreferrer">
                  <MessageCircle className="shrink-0 text-geargreen" size={16} />
                  {content.contact.whatsappPhoto}
                </a>
              </div>

              <div className="mt-6 rounded-xl border border-bluebrand/10 bg-white p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h3 className="text-sm font-black uppercase tracking-[0.12em] text-bluebrand">{content.contact.requirementTitle}</h3>
                  <span className="text-xs font-bold text-steel">{content.contact.selectOne}</span>
                </div>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                  {requirementTypes.map(([type, Icon]) => {
                    const active = form.requirementType === type;
                    return (
                      <button
                        className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border px-3 text-center text-[11px] font-black uppercase transition ${active ? 'border-bluebrand bg-bluebrand text-white shadow-[0_10px_22px_rgba(37,43,139,0.18)]' : 'border-bluebrand/10 bg-softmint/35 text-bluebrand hover:border-accentred hover:bg-white hover:text-accentred'}`}
                        key={type}
                        onClick={() => chooseRequirement(type)}
                        type="button"
                      >
                        <Icon size={16} />
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-bluebrand/10 bg-white p-4">
                <h3 className="mb-4 text-sm font-black uppercase tracking-[0.12em] text-bluebrand">{content.contact.contactDetails}</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <label><FieldLabel required>{content.form.name}</FieldLabel><input className="industrial-input mt-2 bg-white" name="name" value={form.name} onChange={update} placeholder={content.contact.namePlaceholder} required /></label>
                  <label><FieldLabel required>{content.form.phone}</FieldLabel><input className="industrial-input mt-2 bg-white" name="phone" value={form.phone} onChange={update} placeholder={content.contact.phonePlaceholder} required /></label>
                  <label><FieldLabel>{content.form.companyName}</FieldLabel><input className="industrial-input mt-2 bg-white" name="company" value={form.company} onChange={update} placeholder={content.contact.companyPlaceholder} /></label>
                  <label><FieldLabel>{content.form.location}</FieldLabel><input className="industrial-input mt-2 bg-white" name="location" value={form.location} onChange={update} placeholder={content.contact.locationPlaceholder} /></label>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-bluebrand/10 bg-white p-4">
                <h3 className="mb-4 text-sm font-black uppercase tracking-[0.12em] text-bluebrand">{content.contact.machineDetails}</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <label><FieldLabel required>{content.form.requirement}</FieldLabel><input className="industrial-input mt-2 bg-white" name="subject" value={form.subject} onChange={update} placeholder={content.contact.requirementPlaceholder} required /></label>
                </div>
                <label className="mt-4 block"><FieldLabel required>{content.form.message}</FieldLabel><textarea className="industrial-input mt-2 min-h-32 bg-white" name="message" value={form.message} onChange={update} rows="4" placeholder={content.contact.messagePlaceholder} required /></label>
              </div>

              <div className="mt-5 flex flex-col justify-between gap-4 rounded-[1.1rem] border border-bluebrand/10 bg-softmint/55 p-4 md:flex-row md:items-center">
                <p className="text-sm font-bold leading-6 text-steel">{content.contact.photoNote}</p>
                <div className="flex flex-wrap gap-3">
                  <button className="btn-primary" type="submit"><Send size={18} /> {content.common.submitInquiry}</button>
                  <a className="btn-secondary opacity-85" href={whatsappPhoto} target="_blank" rel="noreferrer"><Camera size={18} /> {content.contact.sendPhoto}</a>
                </div>
              </div>
              {status && (
                <p className={`mt-4 flex items-center gap-2 rounded-xl border p-3 font-bold ${status === content.form.sent ? 'border-geargreen/25 bg-geargreen/10 text-bluebrand' : 'border-bluebrand/10 bg-white text-steel'}`}>
                  {status === content.form.sent && <BadgeCheck size={18} className="text-geargreen" />}
                  {status}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <section className="border-b border-white/70 bg-white/45 py-10 backdrop-blur">
        <div className="container-industrial grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="grid gap-3 sm:grid-cols-3">
            {processSteps.map(([count, title]) => (
              <div className="rounded-2xl border border-white/80 bg-white/85 p-5 shadow-premium" key={title}>
                <span className="text-sm font-black uppercase tracking-[0.16em] text-accentred">{count}</span>
                <h3 className="mt-2 font-black uppercase leading-tight text-bluebrand">{title}</h3>
              </div>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {trustSignals.map(([Icon, title]) => (
              <div className="rounded-2xl border border-white/80 bg-white/85 p-5 shadow-premium" key={title}>
                <Icon className="text-geargreen" />
                <p className="mt-3 text-sm font-black uppercase leading-tight text-bluebrand">{title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/70 bg-white/45 py-12 backdrop-blur">
        <div className="container-industrial">
          <div className="grid overflow-hidden rounded-[1.35rem] border border-white/70 bg-white shadow-industrial lg:grid-cols-[0.72fr_1.28fr]">
            <div className="bg-softmint/75 p-6 md:p-8">
              <p className="premium-kicker">{content.contact.locationEyebrow}</p>
              <h2 className="mt-5 text-3xl font-black uppercase leading-tight text-bluebrand">{content.contact.locationTitle}</h2>
              <p className="mt-4 font-bold leading-8 text-steel">{workshopAddress}.</p>
              <div className="mt-6 grid gap-3">
                <a className="btn-primary w-fit" href={mapLink} target="_blank" rel="noreferrer">
                  <Navigation size={18} /> {content.contact.openMaps}
                </a>
                <a className="btn-secondary w-fit" href={salesPhoneHref}><Phone size={18} /> {content.contact.callBeforeVisit}</a>
              </div>
            </div>
            <iframe
              className="h-80 w-full lg:h-full"
              title="Umiyaji Gear Chakkar location map"
              src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
