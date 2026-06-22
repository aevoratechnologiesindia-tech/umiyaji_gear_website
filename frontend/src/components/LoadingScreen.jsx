import { motion } from 'framer-motion';
import Logo from './Logo.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function LoadingScreen() {
  const { content } = useLanguage();

  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-center bg-mint"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0, pointerEvents: 'none' }}
      transition={{ delay: 0.75, duration: 0.45 }}
    >
      <div className="text-center">
        <div className="mb-5 flex justify-center">
          <Logo size="lg" showText={false} />
        </div>
        <p className="text-lg font-black uppercase text-bluebrand">{content.company.name}</p>
        <p className="mt-1 text-sm font-bold uppercase text-accentred">{content.loading}</p>
      </div>
    </motion.div>
  );
}
