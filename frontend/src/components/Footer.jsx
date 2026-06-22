import { Link } from 'react-router-dom';
import { Box, ChevronRight, Clock3, Link as LinkIcon, Mail, MapPin, Phone, Settings, ShieldCheck, Wrench } from 'lucide-react';
import Logo from './Logo.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

const socialLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/umiyaji-gear-chakkar/?isSelfProfile=false', className: 'bg-[#0A66C2] hover:shadow-[0_14px_28px_rgba(10,102,194,0.34)]' },
  { name: 'YouTube', href: 'https://youtube.com/@umiyajigear?si=GI_DwRlOP0zoTn7L', className: 'bg-white hover:shadow-[0_14px_28px_rgba(255,0,0,0.30)]' },
  { name: 'WhatsApp', href: 'https://wa.me/919429400690', className: 'bg-[#25D366] hover:shadow-[0_14px_28px_rgba(37,211,102,0.30)]' }
];

function SocialLogo({ name }) {
  if (name === 'LinkedIn') {
    return (
      <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none">
        <path fill="#fff" d="M6.72 9.86h3.05V19H6.72V9.86Zm1.53-4.54a1.77 1.77 0 1 1 0 3.54 1.77 1.77 0 0 1 0-3.54ZM11.54 9.86h2.92v1.25h.04c.41-.77 1.41-1.58 2.91-1.58 3.11 0 3.69 2.05 3.69 4.71V19h-3.05v-4.22c0-1.01-.02-2.3-1.4-2.3-1.4 0-1.62 1.1-1.62 2.23V19h-3.49V9.86Z" />
      </svg>
    );
  }

  if (name === 'YouTube') {
    return (
      <svg aria-hidden="true" className="h-7 w-7" viewBox="0 0 28 20" fill="none">
        <path fill="#FF0000" d="M27.42 3.12A3.49 3.49 0 0 0 24.96.66C22.79.08 14 .08 14 .08S5.21.08 3.04.66A3.49 3.49 0 0 0 .58 3.12C0 5.29 0 9.82 0 9.82s0 4.53.58 6.7a3.49 3.49 0 0 0 2.46 2.46c2.17.58 10.96.58 10.96.58s8.79 0 10.96-.58a3.49 3.49 0 0 0 2.46-2.46c.58-2.17.58-6.7.58-6.7s0-4.53-.58-6.7Z" />
        <path fill="#fff" d="m11.2 13.98 7.3-4.16-7.3-4.16v8.32Z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none">
      <path fill="#fff" d="M12.04 2.5a9.37 9.37 0 0 0-7.98 14.28L3 21.5l4.84-1.03a9.38 9.38 0 1 0 4.2-17.97Zm0 1.78a7.6 7.6 0 0 1 6.48 11.57 7.6 7.6 0 0 1-9.99 2.86l-.33-.18-2.78.59.61-2.7-.2-.35A7.59 7.59 0 0 1 12.04 4.28Zm-3.28 3.9c-.16 0-.42.06-.64.31-.22.25-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.66 2.67 4.12 3.63 2.04.8 2.46.64 2.9.6.44-.04 1.43-.58 1.63-1.15.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28-.24-.12-1.43-.71-1.65-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46Z" />
    </svg>
  );
}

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
      { name: 'Sales', number: '+91 94294 00690', whatsapp: '919429400690' },
      { name: 'Support', number: '+91 98251 55937', whatsapp: '919825155937' }
    ],
    address: '4 - Gulabwdi, Opp. Giriraj Enterprise, Umakant Pandit Udhyognagar, Mavdi Plot, Rajkot - 360004.'
  };
  const mapLink = 'https://www.google.com/maps/place/22%C2%B016%2731.6%22N+70%C2%B047%2718.5%22E/@22.2754536,70.7858925,17z/data=!3m1!4b1!4m4!3m3!8m2!3d22.2754536!4d70.7884674?hl=en&entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D';
  const trustItems = [
    [ShieldCheck, 'Quality Assured', 'High quality products built to last.'],
    [Settings, 'Precision Engineering', 'Advanced technology for high precision.'],
    [Wrench, 'Expert Support', 'Skilled team support for repair and fitting.'],
    [Clock3, 'Timely Delivery', 'On-time delivery, every time.']
  ];

  return (
    <footer className="relative overflow-hidden border-t-[6px] border-accentred bg-[#101c62] text-white">
      <div className="pointer-events-none absolute -right-28 top-24 h-96 w-96 rounded-full border-[70px] border-white/[0.035]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(80,105,255,0.22),transparent_32%),radial-gradient(circle_at_82%_18%,rgba(32,61,170,0.34),transparent_35%),linear-gradient(135deg,#101c62,#142273_48%,#0f1a58)]" />

      <div className="container-industrial relative grid gap-7 py-8 md:py-9 lg:grid-cols-[1.05fr_0.75fr_0.95fr_1.3fr] lg:gap-8">
        <div className="max-w-sm">
          <Logo size="sm" light />
          <p className="mt-4 text-sm font-medium leading-6 text-white/78">{company.description}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {socialLinks.map(({ name, href, className }) => (
              <a
                aria-label={name}
                className={`grid h-11 w-11 place-items-center rounded-xl border border-white/15 shadow-[0_16px_36px_rgba(0,0,0,0.28)] ring-1 ring-white/10 transition hover:-translate-y-1 ${className}`}
                href={href}
                key={name}
                rel="noreferrer"
                target="_blank"
                title={name}
              >
                <SocialLogo name={name} />
              </a>
            ))}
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
              key={phone.name}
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
        <div className="container-industrial grid gap-5 md:grid-cols-2 xl:grid-cols-4">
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

      <div className="relative px-5 pb-32 pt-5 text-center sm:py-5">
        <div className="container-industrial grid justify-items-center gap-5">
          <a
            className="group relative isolate w-fit overflow-hidden rounded-2xl border border-mint/20 bg-[#0b0b4f] p-[1px] shadow-[0_18px_44px_rgba(0,0,0,0.22)] transition hover:-translate-y-0.5 hover:border-mint/55"
            href="https://aevoratechnologies.com"
            rel="noreferrer"
            target="_blank"
          >
            <span className="absolute inset-0 bg-[linear-gradient(115deg,rgba(20,255,177,0.55),rgba(255,255,255,0.04),rgba(37,43,139,0.45))] opacity-75 transition group-hover:opacity-100" />
            <span className="relative flex items-center gap-3 rounded-2xl bg-[linear-gradient(135deg,rgba(11,11,79,0.96),rgba(24,31,118,0.92))] px-4 py-2.5">
              <span className="text-left">
                <span className="block text-[9px] font-black uppercase tracking-[0.2em] text-mint">Developed by</span>
                <img
                  alt="Aevora Technologies"
                  className="mt-1 h-7 w-auto object-contain transition group-hover:scale-[1.03]"
                  src="/images/gearbox/aevora-technologies-logo-cropped.png"
                />
              </span>
            </span>
          </a>
          <div className="grid justify-items-center gap-3 text-white/82">
            <p className="text-sm font-medium">(C) {new Date().getFullYear()} Umiyaji Gear Chakkar. All Rights Reserved.</p>
            <div className="flex flex-wrap justify-center gap-4 text-xs font-medium text-white/78">
              <Link to="/contact" className="hover:text-white">Privacy Policy</Link>
              <span className="text-white/35">|</span>
              <Link to="/contact" className="hover:text-white">Terms & Conditions</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
