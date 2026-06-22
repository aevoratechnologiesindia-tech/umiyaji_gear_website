import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

const API_BASE = import.meta.env.VITE_API_BASE || '';
export default function Products() {
  const [active, setActive] = useState('All');
  const { content } = useLanguage();
  const filterKeys = ['All', 'Gear', 'Gearbox', 'Shafts', 'Motors'];
  const visible = active === 'All' ? content.products : content.products.filter((item) => item.groupKey === active);

  async function inquire(product) {
    const message = encodeURIComponent(`Hello Umiyaji Gear Chakkar, I want inquiry for ${product.title}. Material: ${product.material}. Application: ${product.application}.`);
    await fetch(`${API_BASE}/api/product-inquiry`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Website Visitor',
        phone: 'Not provided',
        subject: product.title,
        message: `Product inquiry for ${product.title}`,
        product: product.title,
        type: 'product-inquiry'
      })
    }).catch(() => {});
    window.location.href = `https://wa.me/919429400690?text=${message}`;
  }

  return (
    <>
      <section className="section-pad">
        <div className="container-industrial">
          <SectionHeader eyebrow={content.pages.products[0]} title={content.pages.products[3]} />
          <div className="mb-8 flex flex-wrap gap-3">
            {filterKeys.map((filter, index) => (
              <button className={active === filter ? 'btn-primary min-h-10 px-4 text-sm' : 'btn-secondary min-h-10 px-4 text-sm'} key={filter} onClick={() => setActive(filter)} type="button">
                {content.filters[index]}
              </button>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {visible.map((product, index) => (
              <motion.article
                className="industrial-card group flex min-h-[430px] flex-col"
                key={product.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.03 }}
              >
                <div className="relative z-10 mb-6 h-44 overflow-hidden rounded-3xl bg-steel">
                  <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={product.image} alt={`${product.title} real product photo`} loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-bluebrand/80 via-bluebrand/12 to-transparent" />
                  <span className="absolute bottom-3 right-3 rounded-xl bg-white/90 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-bluebrand">{product.group}</span>
                </div>
                <h2 className="relative z-10 text-2xl font-black uppercase text-bluebrand">{product.title}</h2>
                <p className="relative z-10 mt-3 font-semibold leading-7 text-steel">{product.description}</p>
                <div className="relative z-10 my-5 rounded-3xl border border-bluebrand/10 bg-softmint/80 p-5">
                  <p className="text-xs font-black uppercase text-bluebrand">{content.common.material}</p>
                  <p className="font-bold text-steel">{product.material}</p>
                  <p className="mt-3 text-xs font-black uppercase text-bluebrand">{content.common.application}</p>
                  <p className="font-bold text-steel">{product.application}</p>
                </div>
                <button className="btn-primary relative z-10 mt-auto" onClick={() => inquire(product)} type="button">{content.common.inquireNow} <ArrowRight size={18} /></button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
