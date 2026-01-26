import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Globe, Target, MapPin, Scale } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import profilePhoto from '@/assets/profile-photo.jpg';

export const AboutSection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const highlights = [
    {
      icon: GraduationCap,
      title: 'Gestão Ambiental',
      color: 'text-geo-green',
    },
    {
      icon: MapPin,
      title: 'Geoprocessamento',
      color: 'text-geo-purple',
    },
    {
      icon: Scale,
      title: 'Apoio Técnico Jurídico',
      color: 'text-geo-green-light',
    },
    {
      icon: Target,
      title: 'Análises Espaciais',
      color: 'text-geo-purple-light',
    },
  ];

  return (
    <section id="about" className="section-padding relative" ref={ref}>
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-geo-purple/5 to-transparent" />
      
      <div className="container-narrow relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* Left Content */}
          <div>
            {/* Profile Photo - Square with rounded corners */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 }}
              className="mb-8 flex justify-center lg:justify-start"
            >
              <div className="relative">
                <div className="w-52 h-52 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-2xl overflow-hidden border-4 border-geo-purple/30 shadow-2xl shadow-geo-purple/30">
                  <img 
                    src={profilePhoto} 
                    alt="Renato Perine" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-geo-purple/20 to-transparent pointer-events-none" />
              </div>
            </motion.div>

            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-geo-purple font-mono text-sm tracking-widest uppercase"
            >
              {t('about.title')}
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl font-bold mt-4 mb-6"
            >
              Renato <span className="text-gradient">Perine</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground leading-relaxed mb-4"
            >
              {t('about.description')}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="text-muted-foreground leading-relaxed mb-6"
            >
              {t('about.experience')}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="text-geo-green font-medium"
            >
              {t('about.focus')}
            </motion.p>
          </div>

          {/* Right - Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="card-elevated p-6 hover-lift group"
              >
                <item.icon className={`w-8 h-8 ${item.color} mb-4 group-hover:scale-110 transition-transform`} />
                <h3 className="font-medium text-sm">{item.title}</h3>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
