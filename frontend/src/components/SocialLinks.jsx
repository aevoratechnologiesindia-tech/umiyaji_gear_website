const socialLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/umiyaji-gear-chakkar/?isSelfProfile=false', className: 'bg-[#0A66C2] hover:shadow-[0_14px_28px_rgba(10,102,194,0.34)]' },
  { name: 'YouTube', href: 'https://youtube.com/@umiyajigear?si=GI_DwRlOP0zoTn7L', className: 'bg-white hover:shadow-[0_14px_28px_rgba(255,0,0,0.30)]' },
  { name: 'WhatsApp', href: 'https://wa.me/919429400690', className: 'bg-[#25D366] hover:shadow-[0_14px_28px_rgba(37,211,102,0.30)]' }
];

function SocialLogo({ name, compact = false }) {
  if (name === 'LinkedIn') {
    return (
      <svg aria-hidden="true" className={compact ? 'h-3.5 w-3.5' : 'h-6 w-6'} viewBox="0 0 24 24" fill="none">
        <path fill="#fff" d="M6.72 9.86h3.05V19H6.72V9.86Zm1.53-4.54a1.77 1.77 0 1 1 0 3.54 1.77 1.77 0 0 1 0-3.54ZM11.54 9.86h2.92v1.25h.04c.41-.77 1.41-1.58 2.91-1.58 3.11 0 3.69 2.05 3.69 4.71V19h-3.05v-4.22c0-1.01-.02-2.3-1.4-2.3-1.4 0-1.62 1.1-1.62 2.23V19h-3.49V9.86Z" />
      </svg>
    );
  }

  if (name === 'YouTube') {
    return (
      <svg aria-hidden="true" className={compact ? 'h-4 w-5' : 'h-7 w-7'} viewBox="0 0 28 20" fill="none">
        <path fill="#FF0000" d="M27.42 3.12A3.49 3.49 0 0 0 24.96.66C22.79.08 14 .08 14 .08S5.21.08 3.04.66A3.49 3.49 0 0 0 .58 3.12C0 5.29 0 9.82 0 9.82s0 4.53.58 6.7a3.49 3.49 0 0 0 2.46 2.46c2.17.58 10.96.58 10.96.58s8.79 0 10.96-.58a3.49 3.49 0 0 0 2.46-2.46c.58-2.17.58-6.7.58-6.7s0-4.53-.58-6.7Z" />
        <path fill="#fff" d="m11.2 13.98 7.3-4.16-7.3-4.16v8.32Z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className={compact ? 'h-3.5 w-3.5' : 'h-6 w-6'} viewBox="0 0 24 24" fill="none">
      <path fill="#fff" d="M12.04 2.5a9.37 9.37 0 0 0-7.98 14.28L3 21.5l4.84-1.03a9.38 9.38 0 1 0 4.2-17.97Zm0 1.78a7.6 7.6 0 0 1 6.48 11.57 7.6 7.6 0 0 1-9.99 2.86l-.33-.18-2.78.59.61-2.7-.2-.35A7.59 7.59 0 0 1 12.04 4.28Zm-3.28 3.9c-.16 0-.42.06-.64.31-.22.25-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.66 2.67 4.12 3.63 2.04.8 2.46.64 2.9.6.44-.04 1.43-.58 1.63-1.15.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28-.24-.12-1.43-.71-1.65-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46Z" />
    </svg>
  );
}

export function SocialIconRow({ compact = false, className = '' }) {
  const rowClassName = compact ? 'flex shrink-0 items-center gap-1.5' : 'flex flex-wrap gap-3';
  const linkClassName = compact
    ? 'grid h-6 w-6 place-items-center rounded-md border border-white/15 ring-1 ring-white/10 transition hover:-translate-y-0.5'
    : 'grid h-11 w-11 place-items-center rounded-xl border border-white/15 shadow-[0_16px_36px_rgba(0,0,0,0.28)] ring-1 ring-white/10 transition hover:-translate-y-1';

  return (
    <div className={`${rowClassName} ${className}`}>
      {socialLinks.map(({ name, href, className: brandClassName }) => (
        <a
          aria-label={name}
          className={`${linkClassName} ${brandClassName}`}
          href={href}
          key={name}
          rel="noreferrer"
          target="_blank"
          title={name}
        >
          <SocialLogo name={name} compact={compact} />
        </a>
      ))}
    </div>
  );
}
