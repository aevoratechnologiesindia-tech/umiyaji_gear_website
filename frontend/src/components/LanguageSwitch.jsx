import { useState } from 'react';
import { Check, Languages } from 'lucide-react';
import { languages } from '../context/languages.js';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function LanguageSwitch() {
  const [open, setOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const active = languages.find((item) => item.code === language) || languages[0];

  return (
    <div className="relative w-full sm:w-auto" data-voice-ignore>
      <button
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-bluebrand/10 bg-white px-3 text-xs font-black uppercase text-bluebrand shadow-premium transition hover:text-accentred sm:w-auto sm:justify-start lg:h-10 lg:rounded-lg"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label="Change language"
      >
        <Languages size={16} />
        {active.short}
      </button>
      {open && (
        <div className="absolute left-0 right-0 top-12 z-50 overflow-hidden rounded-xl border border-bluebrand/10 bg-white shadow-industrial sm:left-auto sm:min-w-36">
          {languages.map((item) => (
            <button
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-black text-bluebrand transition hover:bg-softmint hover:text-accentred"
              key={item.code}
              type="button"
              onClick={() => {
                setLanguage(item.code);
                setOpen(false);
              }}
            >
              {item.label}
              {item.code === language && <Check size={16} className="text-accentred" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
