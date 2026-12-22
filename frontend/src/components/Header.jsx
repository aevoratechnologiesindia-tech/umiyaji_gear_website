import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Download, Mail, Menu, Phone, ShieldCheck, X } from 'lucide-react';
import LanguageSwitch from './LanguageSwitch.jsx';
import Logo from './Logo.jsx';
import { SocialIconRow } from './SocialLinks.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

const navPaths = [
  { to: '/', labelIndex: 0 },
  { to: '/products', labelIndex: 1 },
  { to: '/services', labelIndex: 2 },
  { to: '/projects', labelIndex: 3 },
  { to: '/contact', labelIndex: 4 }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { content } = useLanguage();
  const navItems = navPaths.map((item) => ({ to: item.to, label: content.nav[item.labelIndex] }));
  const companyEmail = 'sales.umiyajigears@gmail.com';
  const isoCertificateHref = '/pdf/ISO%209001_UMIYAJI%20GEAR%20CHAKKAR.pdf';

  return (
    <header className="sticky top-0 z-40 border-b border-white/80 bg-white/96 shadow-[0_12px_34px_rgba(37,43,139,0.09)] backdrop-blur-2xl">
      <div className="hidden border-b border-bluebrand/10 bg-bluebrand text-white lg:block">
        <div className="container-industrial flex min-h-10 items-center justify-between gap-3 py-1.5 text-[10px] font-black uppercase leading-4 tracking-[0.08em] xl:text-[11px]">
          <div className="flex shrink-0 items-center gap-3 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5"><Phone size={14} className="shrink-0" /> {content.header.sales}: +91 94294 00690 / +91 95376 55937</span>
            <span className="inline-flex items-center gap-1.5"><Phone size={14} className="shrink-0" /> {content.header.support}: +91 98251 55937</span>
          </div>
          <div className="flex min-w-0 items-center justify-end gap-2">
            <a className="inline-flex min-w-0 items-center gap-1.5 text-mint transition hover:text-white" href={`mailto:${companyEmail}`}>
              <Mail size={14} className="shrink-0" /> <span className="truncate">{companyEmail}</span>
            </a>
            <a
              className="inline-flex h-6 shrink-0 items-center gap-1.5 rounded-md border border-geargreen bg-geargreen/20 px-2 text-[10px] text-mint shadow-[0_0_0_1px_rgba(30,155,99,0.28),0_8px_18px_rgba(30,155,99,0.20)] transition hover:border-mint hover:bg-geargreen hover:text-white"
              href={isoCertificateHref}
              rel="noreferrer"
              target="_blank"
              title="View ISO 9001 certificate"
            >
              <ShieldCheck size={13} /> ISO 9001
            </a>
            <SocialIconRow compact />
          </div>
        </div>
      </div>

      <div className="container-industrial flex min-h-[70px] items-center justify-between gap-5">
        <Link className="group flex items-center gap-4 uppercase text-bluebrand" to="/" onClick={() => setOpen(false)}>
          <Logo size="xs" />
          <span className="hidden border-l-2 border-accentred/70 pl-4 text-[11px] font-black uppercase leading-5 tracking-[0.18em] text-steel xl:block">
            {content.header.subtitle1}<br />
            {content.header.subtitle2}
          </span>
        </Link>

        <button className="grid h-11 w-11 place-items-center rounded-2xl border border-bluebrand/15 bg-white text-bluebrand shadow-premium lg:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`${open ? 'flex' : 'hidden'} absolute left-4 right-4 top-[76px] z-50 max-h-[calc(100svh-92px)] flex-col gap-2 overflow-y-auto rounded-[1.15rem] border border-bluebrand/10 bg-white p-3 shadow-[0_24px_70px_rgba(37,43,139,0.20)] lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:gap-1 lg:overflow-visible lg:rounded-xl lg:border lg:border-bluebrand/10 lg:bg-white/65 lg:p-1.5 lg:shadow-none`} aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `relative flex min-h-11 w-full items-center rounded-xl px-4 py-3 text-[13px] font-black uppercase tracking-[0.08em] text-bluebrand transition lg:min-h-0 lg:w-auto lg:rounded-lg lg:px-3 lg:py-2 lg:text-[12px] ${isActive ? 'bg-softmint text-accentred shadow-premium' : 'bg-white hover:bg-softmint hover:text-accentred lg:bg-transparent'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="grid gap-3 border-t border-bluebrand/10 pt-3 sm:grid-cols-[auto_auto_1fr] lg:flex lg:flex-wrap lg:items-center lg:border-0 lg:pt-0">
            <LanguageSwitch />
            <a className="btn-header-control w-full sm:w-auto lg:hidden" href={isoCertificateHref} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
              <ShieldCheck size={17} /> ISO 9001
            </a>
            <a className="btn-quote-header w-full sm:w-auto" href="/umiyaji-gear-chakkar.pdf" download="UMIYAJI GEAR CHHKKAR.pdf" onClick={() => setOpen(false)}>
              <Download size={17} /> {content.common.getQuote}
            </a>
            <SocialIconRow compact className="justify-center rounded-xl bg-bluebrand p-2 sm:col-span-3 lg:hidden" />
          </div>
        </nav>
      </div>
    </header>
  );
}
