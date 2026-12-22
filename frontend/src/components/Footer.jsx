import { Link } from 'react-router-dom';
import { Box, ChevronRight, Clock3, Link as LinkIcon, Mail, MapPin, Phone, Settings, ShieldCheck, Wrench } from 'lucide-react';
import Logo from './Logo.jsx';
import { SocialIconRow } from './SocialLinks.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

const isoCertificateHref = '/pdf/ISO%209001_UMIYAJI%20GEAR%20CHAKKAR.pdf';

export default function Footer() {
  const { content } = useLanguage();
  const companyEmail = 'sales.umiyajigears@gmail.com';
  const quickLinks = [
    { label: content.nav[1], to: '/products' },
    { label: content.nav[2], to: '/services' },
    { label: content.nav[3], to: '/projects' },
    { label: content.nav[4], to: '/contact' }
  ];
  const company = {
    ...content.company,
    phones: [
      { name: content.header.sales, number: '+91 94294 00690', whatsapp: '919429400690' },
      { name: content.header.sales, number: '+91 95376 55937', whatsapp: '919537655937' },
      { name: content.header.support, number: '+91 98251 55937', whatsapp: '919825155937' }
    ],
    address: '4 - Gulabwdi, Opp. Giriraj Enterprise, Umakant Pandit Udhyognagar, Mavdi Plot, Rajkot - 360004.'
  };
  const mapLink = 'https://www.google.com/maps/place/22%C2%B016%2731.6%22N+70%C2%B047%2718.5%22E/@22.2754536,70.7858925,17z/data=!3m1!4b1!4m4!3m3!8m2!3d22.2754536!4d70.7884674?hl=en&entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D';
  const trustIcons = [ShieldCheck, Settings, Wrench, Clock3];
  const trustItems = content.footer.trustItems.map(([title, text], index) => [
    trustIcons[index],
    title,
    text
  ]);

  return (
    <footer className="relative overflow-hidden border-t-[6px] border-accentred bg-[#101c62] text-white">
      <div className="pointer-events-none absolute -right-28 top-24 h-96 w-96 rounded-full border-[70px] border-white/[0.035]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(80,105,255,0.22),transparent_32%),radial-gradient(circle_at_82%_18%,rgba(32,61,170,0.34),transparent_35%),linear-gradient(135deg,#101c62,#142273_48%,#0f1a58)]" />

      <div className="container-industrial relative grid gap-7 py-8 md:py-9 lg:grid-cols-[1.05fr_0.75fr_0.95fr_1.3fr] lg:gap-8">
        <div className="mx-auto max-w-sm lg:mx-0">
          <Logo size="sm" light />
          <p className="mt-4 text-sm font-medium leading-6 text-white/78">{company.description}</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-5 sm:gap-3 sm:justify-start">
            <SocialIconRow />
          </div>
        </div>

        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-mint shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
              <LinkIcon size={21} />
            </span>
            <h3 className="red-rule text-base font-black uppercase tracking-[0.04em] text-white">{content.footer.quickLinks}</h3>
          </div>
          {quickLinks.map((item) => (
            <Link className="mb-3.5 flex items-center gap-3 text-sm font-medium text-white/82 transition hover:translate-x-1 hover:text-white" key={item.to} to={item.to}>
              <ChevronRight size={17} className="text-white/80" />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>

        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-mint shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
              <Box size={22} />
            </span>
            <h3 className="red-rule text-base font-black uppercase tracking-[0.04em] text-white">{content.productsHeading}</h3>
          </div>
          {content.products.slice(0, 5).map((item) => (
            <Link className="mb-3.5 flex items-center gap-3 text-sm font-medium text-white/82 transition hover:translate-x-1 hover:text-white" key={item.title} to="/products">
              <ChevronRight size={17} className="text-white/80" />
              <span>{item.title}</span>
            </Link>
          ))}
        </div>

        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-mint shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
              <Phone size={22} />
            </span>
            <h3 className="red-rule text-base font-black uppercase tracking-[0.04em] text-white">{content.footer.contactInfo}</h3>
          </div>
          {company.phones.map((phone) => (
            <a
              className="mb-3.5 flex gap-3 text-sm font-medium leading-6 text-white/82 transition hover:text-mint"
              href={`https://wa.me/${phone.whatsapp}`}
              key={phone.whatsapp}
              rel="noreferrer"
              target="_blank"
            >
              <Phone size={16} className="shrink-0" /> {phone.name}: {phone.number}
            </a>
          ))}
          <a className="mb-3.5 flex gap-3 text-sm font-medium leading-6 text-white/82 transition hover:text-mint" href={`mailto:${companyEmail}`}>
            <Mail size={18} className="mt-1 shrink-0" /> {companyEmail}
          </a>
          <a
            className="flex gap-3 text-sm font-medium leading-6 text-white/82 transition hover:text-mint"
            href={mapLink}
            rel="noreferrer"
            target="_blank"
          >
            <MapPin size={19} className="mt-1 shrink-0" /> {company.address}
          </a>
        </div>
      </div>

      <div className="relative border-y border-white/18 py-4">
        <div className="container-industrial grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          <a
            className="flex items-center gap-3 rounded-xl border border-mint/30 bg-geargreen/20 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition hover:-translate-y-0.5 hover:border-mint hover:bg-geargreen/30 xl:border-r xl:border-white/16 xl:pr-5"
            href={isoCertificateHref}
            rel="noreferrer"
            target="_blank"
            title="View ISO 9001 certificate"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-mint text-bluebrand shadow-[0_12px_28px_rgba(0,0,0,0.18)]">
              <ShieldCheck size={23} />
            </span>
            <span>
              <span className="block text-[11px] font-black uppercase tracking-[0.08em] text-mint">ISO 9001 Certified</span>
              <span className="mt-0.5 block text-xs leading-5 text-white/76">View official certificate PDF.</span>
            </span>
          </a>
          {trustItems.map(([Icon, title, text], index) => (
            <div className="flex items-center gap-3 xl:border-r xl:border-white/16 xl:pr-5 last:border-r-0" key={title}>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
                <Icon size={23} />
              </span>
              <span>
                <span className="block text-[11px] font-black uppercase tracking-[0.08em] text-white/88">{title}</span>
                <span className="mt-0.5 block text-xs leading-5 text-white/72">{text}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="relative border-t border-white/10 px-5 py-5">
        <div className="container-industrial flex flex-col items-center gap-4 sm:grid sm:grid-cols-[auto_1fr_auto] sm:items-center">

          {/* LEFT — Developed by Aevora badge */}
          <a
            href="https://aevoratechnologies.com"
            rel="noreferrer"
            target="_blank"
            className="group relative flex items-center gap-3 overflow-hidden rounded-2xl p-[1.5px] shadow-[0_0_28px_rgba(20,255,177,0.12)] transition-all duration-500 hover:shadow-[0_0_42px_rgba(20,255,177,0.28)] hover:-translate-y-0.5"
            style={{ background: 'linear-gradient(135deg, rgba(20,255,177,0.6), rgba(37,43,139,0.6), rgba(20,255,177,0.3))' }}
          >
            <span
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: 'linear-gradient(115deg, rgba(20,255,177,0.9), transparent 40%, rgba(37,43,139,0.8))' }}
            />
            <span className="relative flex items-center gap-3 rounded-[14px] px-4 py-2.5" style={{ background: 'linear-gradient(145deg, #080825, #111852)' }}>
              <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint/10 ring-1 ring-mint/30">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint/20 duration-1000" />
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-mint" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
                </svg>
              </span>
              <span className="flex flex-col">
                <span className="text-[8.5px] font-black uppercase tracking-[0.22em] text-mint/80">{content.footer.developedBy}</span>
                <img
                  alt="Aevora Technologies"
                  className="mt-1 h-[26px] w-auto object-contain brightness-[1.15] transition duration-300 group-hover:brightness-125 group-hover:scale-[1.04]"
                  src="/images/gearbox/aevora-technologies-logo-cropped.png"
                />
              </span>
            </span>
          </a>

          {/* CENTER — Copyright + links */}
          <div className="flex flex-col items-center gap-2 text-center">
            <p className="text-[13px] font-semibold text-white/70">
              © {new Date().getFullYear()} Umiyaji Gear Chakkar. All Rights Reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-medium text-white/50">
              <Link to="/contact" className="transition hover:text-white/90">{content.footer.privacyPolicy}</Link>
              <span className="h-3 w-px bg-white/20" />
              <Link to="/contact" className="transition hover:text-white/90">{content.footer.termsAndConditions}</Link>
            </div>
          </div>

          {/* RIGHT — intentionally empty to keep center balanced */}
          <div className="hidden sm:block sm:w-[180px]" />

        </div>
      </div>
    </footer>
  );
}
