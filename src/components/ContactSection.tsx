import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const ContactSection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const email = 'renatoperine93@gmail.com';
  const phone = '11974988336';
  const whatsappLink = `https://wa.me/55${phone}`;

  return (
    <section id="contact" className="section-padding relative" ref={ref}>
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-hero opacity-50" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-geo-purple to-transparent" />

      <div className="container-narrow relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">{t('contact.title')}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center max-w-xl mx-auto space-y-4"
        >
          {/* Email Contact */}
          <motion.a
            href={`mailto:${email}`}
            whileHover={{ scale: 1.02, x: 8 }}
            whileTap={{ scale: 0.98 }}
            className="card-elevated p-6 flex items-center gap-4 hover-lift group w-full max-w-md"
          >
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-geo-purple to-geo-purple-dark flex items-center justify-center group-hover:scale-110 transition-transform">
              <Mail className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="text-left">
              <p className="text-sm text-muted-foreground">{t('contact.email')}</p>
              <p className="font-medium text-foreground">{email}</p>
            </div>
          </motion.a>

          {/* WhatsApp Contact */}
          <motion.a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02, x: 8 }}
            whileTap={{ scale: 0.98 }}
            className="card-elevated p-6 flex items-center gap-4 hover-lift group w-full max-w-md"
          >
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-geo-green to-geo-green-dark flex items-center justify-center group-hover:scale-110 transition-transform">
              <Phone className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="text-left">
              <p className="text-sm text-muted-foreground">{t('contact.phone')}</p>
              <p className="font-medium text-foreground">+55 11 97498-8336</p>
            </div>
          </motion.a>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center gap-2 text-muted-foreground mt-6"
          >
            <MapPin className="w-4 h-4 text-geo-green" />
            <span className="text-sm">{t('contact.brazil')}</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
