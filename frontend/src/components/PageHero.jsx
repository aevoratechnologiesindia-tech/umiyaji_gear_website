export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="relative overflow-hidden border-b border-white/70 blueprint-surface">
      <div className="absolute left-0 right-0 top-11 h-1 bg-accentred/90 shadow-[0_10px_0_rgba(37,43,139,0.06)]" />
      <div className="container-industrial relative py-20 md:py-28">
        <p className="premium-kicker">{eyebrow}</p>
        <h1 className="mt-6 max-w-5xl text-4xl font-black uppercase leading-[0.95] text-bluebrand md:text-7xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg font-semibold leading-8 text-steel">{text}</p>
      </div>
    </section>
  );
}
