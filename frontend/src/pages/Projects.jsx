import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import SectionHeader from '../components/SectionHeader.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

const projectPageCopy = {
  en: {
    introText: 'Short and realistic references for gearbox projects, gear manufacturing, fabrication work, and special part development.',
    galleryEyebrow: 'Workshop Photos',
    galleryTitle: 'Product and workshop photo gallery.',
    galleryText: 'Clean references from product and workshop sources.',
    workshopReference: 'Workshop reference',
    inquiryEyebrow: 'Project inquiry',
    inquiryTitle: 'Need similar gear or gearbox work?',
    sales: 'Sales',
    support: 'Support',
    callNow: 'Call Now'
  },
  gu: {
    introText: '\u0a97\u0abf\u0aaf\u0ab0\u0aac\u0acb\u0a95\u0acd\u0ab8 \u0aaa\u0acd\u0ab0\u0acb\u0a9c\u0ac7\u0a95\u0acd\u0a9f, \u0a97\u0abf\u0aaf\u0ab0 \u0aae\u0ac7\u0aa8\u0acd\u0aaf\u0ac1\u0aab\u0ac7\u0a95\u0acd\u0a9a\u0ab0\u0abf\u0a82\u0a97, \u0aab\u0ac7\u0aac\u0acd\u0ab0\u0abf\u0a95\u0ac7\u0ab6\u0aa8 \u0ab5\u0ab0\u0acd\u0a95 \u0a85\u0aa8\u0ac7 \u0ab8\u0acd\u0aaa\u0ac7\u0ab6\u0abf\u0aaf\u0ab2 \u0aaa\u0abe\u0ab0\u0acd\u0a9f \u0aa1\u0ac7\u0ab5\u0ab2\u0aaa\u0aae\u0ac7\u0aa8\u0acd\u0a9f \u0aae\u0abe\u0a9f\u0ac7 \u0a9f\u0ac2\u0a82\u0a95\u0abe \u0a85\u0aa8\u0ac7 \u0ab5\u0abe\u0ab8\u0acd\u0aa4\u0ab5\u0abf\u0a95 \u0ab0\u0ac7\u0aab\u0ab0\u0aa8\u0acd\u0ab8.',
    galleryEyebrow: '\u0ab5\u0ab0\u0acd\u0a95\u0ab6\u0acb\u0aaa \u0aab\u0acb\u0a9f\u0abe',
    galleryTitle: '\u0aaa\u0acd\u0ab0\u0acb\u0aa1\u0a95\u0acd\u0a9f \u0a85\u0aa8\u0ac7 \u0ab5\u0ab0\u0acd\u0a95\u0ab6\u0acb\u0aaa \u0aab\u0acb\u0a9f\u0acb \u0a97\u0ac7\u0ab2\u0ac7\u0ab0\u0ac0.',
    galleryText: '\u0aaa\u0acd\u0ab0\u0acb\u0aa1\u0a95\u0acd\u0a9f \u0a85\u0aa8\u0ac7 \u0ab5\u0ab0\u0acd\u0a95\u0ab6\u0acb\u0aaa \u0ab8\u0acb\u0ab0\u0acd\u0ab8\u0aae\u0abe\u0a82\u0aa5\u0ac0 \u0a95\u0acd\u0ab2\u0ac0\u0aa8 \u0ab0\u0ac7\u0aab\u0ab0\u0aa8\u0acd\u0ab8.',
    workshopReference: '\u0ab5\u0ab0\u0acd\u0a95\u0ab6\u0acb\u0aaa \u0ab0\u0ac7\u0aab\u0ab0\u0aa8\u0acd\u0ab8',
    inquiryEyebrow: '\u0aaa\u0acd\u0ab0\u0acb\u0a9c\u0ac7\u0a95\u0acd\u0a9f \u0aaa\u0ac2\u0a9b\u0aaa\u0ab0\u0a9b',
    inquiryTitle: '\u0ab8\u0aae\u0abe\u0aa8 \u0a97\u0abf\u0aaf\u0ab0 \u0a85\u0aa5\u0ab5\u0abe \u0a97\u0abf\u0aaf\u0ab0\u0aac\u0acb\u0a95\u0acd\u0ab8 \u0a95\u0abe\u0aae \u0a9c\u0acb\u0a88\u0a8f?',
    sales: '\u0ab8\u0ac7\u0ab2\u0acd\u0ab8',
    support: '\u0ab8\u0aaa\u0acb\u0ab0\u0acd\u0a9f',
    callNow: '\u0a95\u0acb\u0ab2 \u0a95\u0ab0\u0acb'
  },
  hi: {
    introText: '\u0917\u093f\u092f\u0930\u092c\u0949\u0915\u094d\u0938 \u092a\u094d\u0930\u094b\u091c\u0947\u0915\u094d\u091f, \u0917\u093f\u092f\u0930 \u092e\u0948\u0928\u094d\u092f\u0941\u092b\u0948\u0915\u094d\u091a\u0930\u093f\u0902\u0917, \u092b\u0948\u092c\u094d\u0930\u093f\u0915\u0947\u0936\u0928 \u0935\u0930\u094d\u0915 \u0914\u0930 \u0938\u094d\u092a\u0947\u0936\u0932 \u092a\u093e\u0930\u094d\u091f \u0921\u0947\u0935\u0932\u092a\u092e\u0947\u0902\u091f \u0915\u0947 \u091b\u094b\u091f\u0947 \u0914\u0930 \u0930\u093f\u092f\u0932\u093f\u0938\u094d\u091f\u093f\u0915 \u0930\u0947\u092b\u0930\u0947\u0902\u0938.',
    galleryEyebrow: '\u0935\u0930\u094d\u0915\u0936\u0949\u092a \u092b\u094b\u091f\u094b',
    galleryTitle: '\u092a\u094d\u0930\u094b\u0921\u0915\u094d\u091f \u0914\u0930 \u0935\u0930\u094d\u0915\u0936\u0949\u092a \u092b\u094b\u091f\u094b \u0917\u0948\u0932\u0930\u0940.',
    galleryText: '\u092a\u094d\u0930\u094b\u0921\u0915\u094d\u091f \u0914\u0930 \u0935\u0930\u094d\u0915\u0936\u0949\u092a \u0938\u094b\u0930\u094d\u0938 \u0938\u0947 \u0938\u093e\u092b \u0930\u0947\u092b\u0930\u0947\u0902\u0938.',
    workshopReference: '\u0935\u0930\u094d\u0915\u0936\u0949\u092a \u0930\u0947\u092b\u0930\u0947\u0902\u0938',
    inquiryEyebrow: '\u092a\u094d\u0930\u094b\u091c\u0947\u0915\u094d\u091f \u092a\u0942\u091b\u0924\u093e\u091b',
    inquiryTitle: '\u0938\u092e\u093e\u0928 \u0917\u093f\u092f\u0930 \u092f\u093e \u0917\u093f\u092f\u0930\u092c\u0949\u0915\u094d\u0938 \u0915\u093e\u092e \u091a\u093e\u0939\u093f\u090f?',
    sales: '\u0938\u0947\u0932\u094d\u0938',
    support: '\u0938\u092a\u094b\u0930\u094d\u091f',
    callNow: '\u0915\u0949\u0932 \u0915\u0930\u0947\u0902'
  }
};

export default function Projects() {
  const { content, language } = useLanguage();
  const copy = projectPageCopy[language] || projectPageCopy.en;
  return (
    <>
      <section className="py-16 md:py-20">
        <div className="container-industrial">
          <SectionHeader eyebrow={content.home.projectEyebrow} title={content.pages.projects[3]} text={copy.introText} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {content.projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <motion.article
                  className="group flex min-h-[430px] flex-col overflow-hidden rounded-[1.35rem] border border-white/80 bg-white shadow-premium transition duration-300 hover:-translate-y-1 hover:shadow-industrial"
                  key={project.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.04 }}
                >
                  <div className="relative h-56 overflow-hidden bg-softmint">
                    <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={project.image} alt={`${project.title} project work`} loading="lazy" />
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-bluebrand/70 to-transparent" />
                    <span className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-2xl bg-white text-geargreen shadow-premium">
                      <Icon size={25} />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-accentred">{project.category}</p>
                    <h2 className="mt-3 text-2xl font-black uppercase leading-tight text-bluebrand">{project.title}</h2>
                    <p className="mt-3 font-semibold leading-7 text-steel">{project.text}</p>
                    <div className="mt-auto pt-5">
                      <span className="inline-flex rounded-xl bg-softmint px-3 py-2 text-xs font-black uppercase text-bluebrand">{copy.workshopReference}</span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-white/70 bg-white/45 py-16 backdrop-blur md:py-20">
        <div className="container-industrial">
          <SectionHeader eyebrow={copy.galleryEyebrow} title={copy.galleryTitle} text={copy.galleryText} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {content.projects.map((project) => (
              <div className="group overflow-hidden rounded-[1.35rem] border border-white/80 bg-white shadow-premium" key={project.title}>
                <div className="aspect-[4/3] overflow-hidden bg-softmint">
                  <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={project.image} alt={`${project.title} workshop reference`} loading="lazy" />
                </div>
                <div className="border-t border-bluebrand/10 px-4 py-3">
                  <span className="text-sm font-black uppercase tracking-[0.12em] text-bluebrand">{project.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-16">
        <div className="container-industrial metal-panel grid gap-5 p-7 md:grid-cols-[1fr_auto] md:items-center md:p-9">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-mint">{copy.inquiryEyebrow}</p>
            <h2 className="mt-3 text-3xl font-black uppercase leading-tight md:text-5xl">{copy.inquiryTitle}</h2>
            <p className="mt-3 max-w-3xl font-semibold leading-8 text-white/75">{content.company.description}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-black uppercase tracking-[0.08em] text-white transition hover:bg-white hover:text-bluebrand" href="tel:+919429400690">
                <Phone size={16} /> {copy.sales}: 9429400690
              </a>
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-black uppercase tracking-[0.08em] text-white">
                <Phone size={16} /> {copy.support}: 9825155937
              </span>
            </div>
          </div>
          <a className="btn-primary border-white bg-white text-bluebrand hover:border-mint hover:bg-mint" href="tel:+919429400690">{copy.callNow}</a>
        </div>
      </section>
    </>
  );
}
