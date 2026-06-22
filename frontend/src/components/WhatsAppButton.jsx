import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a
      className="fixed bottom-5 right-4 z-40 inline-flex min-h-14 items-center gap-3 rounded-xl border border-white/50 bg-bluebrand px-3 text-white shadow-[0_20px_42px_rgba(37,43,139,0.28)] transition hover:-translate-y-0.5 hover:bg-accentred hover:shadow-[0_24px_48px_rgba(217,68,68,0.24)] sm:right-6 sm:px-5"
      href="https://wa.me/919429400690?text=Hello%20Umiyaji%20Gear%20Chakkar%2C%20I%20want%20a%20quotation%20for%20gear%20or%20gearbox%20work."
      target="_blank"
      rel="noreferrer"
      aria-label="Send inquiry on WhatsApp"
    >
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-bluebrand">
        <MessageCircle size={20} />
      </span>
      <span className="hidden leading-none min-[420px]:block">
        <span className="block text-[10px] font-black uppercase tracking-[0.18em] text-mint">WhatsApp</span>
        <span className="mt-1 block text-sm font-black uppercase tracking-[0.06em]">Inquiry</span>
      </span>
    </a>
  );
}
