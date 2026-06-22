import { motion } from 'framer-motion';

export default function SectionHeader({ eyebrow, title, text, light = false }) {
  return (
    <motion.div
      className="mb-8 max-w-3xl"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55 }}
    >
      <p className={`red-rule text-sm font-black uppercase ${light ? 'text-white' : 'text-accentred'}`}>{eyebrow}</p>
      <h2 className={`mt-4 text-4xl font-black uppercase leading-none md:text-6xl ${light ? 'text-white' : 'text-bluebrand'}`}>
        {title}
      </h2>
      {text && <p className={`mt-4 text-lg font-semibold leading-8 ${light ? 'text-white/80' : 'text-steel'}`}>{text}</p>}
    </motion.div>
  );
}
