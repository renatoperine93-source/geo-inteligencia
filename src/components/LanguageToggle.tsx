import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';

export const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 p-1 rounded-full bg-muted border border-border">
      <motion.button
        onClick={() => setLanguage('pt')}
        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
          language === 'pt'
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:text-foreground'
        }`}
        whileTap={{ scale: 0.95 }}
      >
        🇧🇷 PT
      </motion.button>
      <motion.button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
          language === 'en'
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:text-foreground'
        }`}
        whileTap={{ scale: 0.95 }}
      >
        🇺🇸 EN
      </motion.button>
    </div>
  );
};
