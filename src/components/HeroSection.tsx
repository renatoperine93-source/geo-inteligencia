import { motion } from 'framer-motion';
import { ChevronDown, Globe2, Layers, Map } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import profilePhoto from '@/assets/profile-photo.jpg';

export const HeroSection = () => {
  const { t } = useLanguage();

  const scrollToPortfolio = () => {
    document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-geo-purple/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-geo-green/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--geo-purple) / 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--geo-purple) / 0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="container-narrow relative z-10 text-center">
        {/* Floating Icons */}
        <div className="absolute -top-20 left-10 md:left-20 animate-float">
          <div className="w-16 h-16 rounded-2xl bg-geo-graphite-light border border-border flex items-center justify-center">
            <Globe2 className="w-8 h-8 text-geo-purple" />
          </div>
        </div>
        <div className="absolute -top-10 right-10 md:right-20 animate-float" style={{ animationDelay: '1s' }}>
          <div className="w-14 h-14 rounded-2xl bg-geo-graphite-light border border-border flex items-center justify-center">
            <Layers className="w-7 h-7 text-geo-green" />
          </div>
        </div>
        <div className="absolute top-0 right-1/4 animate-float" style={{ animationDelay: '2s' }}>
          <div className="w-12 h-12 rounded-2xl bg-geo-graphite-light border border-border flex items-center justify-center">
            <Map className="w-6 h-6 text-geo-purple-light" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Profile Photo - Square with rounded corners */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mb-8 flex justify-center"
          >
            <div className="relative">
              <div className="w-52 h-52 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-2xl overflow-hidden border-4 border-geo-purple/30 shadow-2xl shadow-geo-purple/30">
                <img 
                  src={profilePhoto} 
                  alt="Renato Perine" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-geo-purple/20 to-transparent pointer-events-none" />
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-geo-green font-mono text-sm tracking-widest uppercase mb-6"
          >
            Renato Perine
          </motion.p>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="text-gradient glow-text">{t('hero.title')}</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            {t('hero.subtitle')}
          </p>

          <motion.button
            onClick={scrollToPortfolio}
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium hover:glow-purple transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            {t('hero.cta')}
            <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-geo-purple" />
        </motion.div>
      </motion.div>
    </section>
  );
};
