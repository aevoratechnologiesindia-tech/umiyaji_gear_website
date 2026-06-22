import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Camera, Download, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

const GearboxModel = lazy(() => import('../components/GearboxModel.jsx'));

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.22 },
  transition: { duration: 0.55 }
};

export default function Home() {
  const { content } = useLanguage();
  const { company } = content;

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/70">
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(232,247,241,0.98)_0%,rgba(255,255,255,0.90)_44%,rgba(37,43,139,0.58)_100%),url('/images/gearbox/industrial-blue-gearbox.webp')] bg-cover bg-center" />
        <div className="absolute inset-0 blueprint-surface opacity-55" />
        <div className="absolute left-0 right-0 top-0 h-1 bg-accentred" />
        <div className="container-industrial relative grid min-h-[calc(100svh-72px)] items-center gap-6 py-6 md:min-h-[calc(100svh-152px)] md:py-8 lg:grid-cols-[0.96fr_1.04fr] lg:py-8">
          <motion.div className="max-w-5xl" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <p className="premium-kicker">{content.home.heroKicker}</p>
            <h1 className="mt-3 max-w-5xl text-4xl font-black uppercase leading-[0.95] tracking-tight text-bluebrand sm:text-5xl md:text-6xl xl:text-7xl">{company.name}</h1>
            <p className="mt-4 max-w-4xl text-lg font-black leading-tight text-bluebrand md:text-2xl xl:text-3xl">{company.heroLine}</p>
            <p className="mt-3 hidden max-w-4xl text-base font-bold leading-7 text-steel sm:block md:text-lg">{company.description}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a className="btn-primary" href="/umiyaji-gear-chakkar.pdf" download="UMIYAJI GEAR CHHKKAR.pdf">{content.common.getQuote} <Download size={18} /></a>
              <Link className="btn-secondary" to="/services">{content.common.bookService}</Link>
              <a className="btn-secondary" href="https://wa.me/919429400690?text=Hello%20Umiyaji%20Gear%20Chakkar%2C%20I%20want%20to%20send%20a%20gear%20photo." target="_blank" rel="noreferrer">
                <Camera size={18} /> {content.common.sendGearPhoto}
              </a>
            </div>
          </motion.div>
          <motion.div className="relative mx-auto h-[180px] w-full max-w-[500px] min-w-0 sm:h-[245px] lg:h-[300px] lg:self-center xl:h-[325px]" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75 }}>
            <Suspense fallback={<div className="gearbox-model-shell grid place-items-center text-sm font-black uppercase tracking-[0.18em] text-bluebrand">{content.home.loadingGearbox}</div>}>
              <GearboxModel />
            </Suspense>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-white/70 bg-white/35 py-6 backdrop-blur">
        <div className="container-industrial grid gap-3 sm:grid-cols-3">
          {content.home.stats.map((item) => (
            <div className="rounded-2xl border border-white/80 bg-white/78 p-4 shadow-premium backdrop-blur" key={item}>
              <BarChart3 className="mb-2 text-geargreen" size={22} />
              <p className="text-sm font-black uppercase leading-tight text-bluebrand">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-industrial grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader eyebrow={content.home.excellenceEyebrow} title={content.home.excellenceTitle} text={content.home.excellenceText} />
          <motion.div {...reveal} className="industrial-card">
            <p className="relative z-10 text-lg font-semibold leading-9 text-steel">
              {content.home.excellencePara}
            </p>
            <div className="relative z-10 mt-8 grid gap-4 sm:grid-cols-3">
              {content.home.excellenceBlocks.map((item) => (
                <div className="rounded-2xl bg-softmint/70 p-4 text-sm font-black uppercase text-bluebrand" key={item}>{item}</div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-industrial">
          <SectionHeader eyebrow={content.home.productEyebrow} title={content.home.productTitle} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {content.products.slice(0, 6).map((product, index) => (
              <motion.article {...reveal} transition={{ duration: 0.45, delay: index * 0.04 }} className="industrial-card group" key={product.title}>
                <div className="relative z-10 mb-6 h-44 overflow-hidden rounded-3xl bg-softmint">
                  <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={product.image} alt={`${product.title} real product photo`} loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-bluebrand/72 via-bluebrand/8 to-transparent" />
                  <span className="absolute bottom-3 right-3 rounded-xl bg-white/90 px-3 py-1 text-xs font-black uppercase tracking-[0.14em] text-bluebrand">{product.group}</span>
                </div>
                <h3 className="relative z-10 text-2xl font-black uppercase text-bluebrand">{product.title}</h3>
                <p className="relative z-10 mt-3 font-semibold leading-7 text-steel">{product.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-industrial">
          <SectionHeader eyebrow={content.home.serviceEyebrow} title={content.home.serviceTitle} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {content.services.slice(0, 5).map((service) => {
              const Icon = service.icon;
              return (
                <motion.article {...reveal} className="industrial-card min-h-56" key={service.title}>
                  <Icon className="relative z-10 text-geargreen" size={32} />
                  <h3 className="relative z-10 mt-4 text-xl font-black uppercase text-bluebrand">{service.title}</h3>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-white/70 bg-white/45 py-20 backdrop-blur md:py-24">
        <div className="container-industrial">
          <SectionHeader eyebrow={content.home.whyEyebrow} title={content.home.whyTitle} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {content.why.map((item) => {
              const Icon = item.icon;
              return (
                <motion.article {...reveal} className="industrial-card" key={item.title}>
                  <Icon className="relative z-10 text-geargreen" size={32} />
                  <h3 className="relative z-10 mt-4 text-2xl font-black uppercase text-bluebrand">{item.title}</h3>
                  <p className="relative z-10 mt-3 font-semibold leading-7 text-steel">{item.text}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-industrial">
          <SectionHeader eyebrow={content.home.industryEyebrow} title={content.home.industryTitle} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {content.industries.map((industry) => (
              <motion.div {...reveal} className="rounded-3xl border border-white/70 bg-white/80 p-7 text-center font-black uppercase text-bluebrand shadow-premium backdrop-blur transition hover:-translate-y-2 hover:text-accentred" key={industry}>
                {industry}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/70 bg-white/45 py-20 backdrop-blur md:py-24">
        <div className="container-industrial">
          <SectionHeader eyebrow={content.home.projectEyebrow} title={content.home.projectTitle} />
          <div className="grid gap-6 md:grid-cols-3">
            {content.projects.slice(0, 3).map((item, index) => (
              <motion.div {...reveal} transition={{ duration: 0.55, delay: index * 0.06 }} className="group overflow-hidden rounded-[1.35rem] bg-bluebrand shadow-industrial" key={item.title}>
                <div className="relative h-64 overflow-hidden bg-softmint">
                  <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={item.image} alt={`${item.title} project work`} loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-bluebrand/76 via-bluebrand/10 to-transparent" />
                </div>
                <div className="p-7">
                  <p className="premium-kicker text-mint">{item.category}</p>
                  <h3 className="mt-5 text-2xl font-black uppercase text-white">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-industrial metal-panel grid items-center gap-8 p-8 md:grid-cols-[1fr_auto] md:p-14">
          <div>
            <p className="red-rule text-sm font-black uppercase tracking-[0.18em] text-white">{content.home.ctaEyebrow}</p>
            <h2 className="mt-4 text-4xl font-black uppercase leading-none md:text-6xl">{content.home.ctaTitle}</h2>
            <p className="mt-4 max-w-2xl text-lg font-semibold leading-8 text-white/78">{content.home.ctaText}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a className="btn-secondary" href="tel:+919429400690"><Phone size={18} /> {content.common.callNow}</a>
            <a className="btn-primary" href="https://wa.me/919429400690" target="_blank" rel="noreferrer"><MessageCircle size={18} /> {content.common.whatsappInquiry}</a>
          </div>
        </div>
      </section>
    </>
  );
}
