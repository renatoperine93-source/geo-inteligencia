import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Map, Image, Satellite, GitBranch } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const MethodologySection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const methodologies = [
    {
      icon: Map,
      title: t('methodology.sig'),
      description: t('methodology.sigDesc'),
      color: 'from-geo-purple to-geo-purple-dark',
      iconColor: 'text-geo-purple',
    },
    {
      icon: Image,
      title: t('methodology.pdi'),
      description: t('methodology.pdiDesc'),
      color: 'from-geo-green to-geo-green-dark',
      iconColor: 'text-geo-green',
    },
    {
      icon: Satellite,
      title: t('methodology.remote'),
      description: t('methodology.remoteDesc'),
      color: 'from-geo-purple-light to-geo-purple',
      iconColor: 'text-geo-purple-light',
    },
    {
      icon: GitBranch,
      title: t('methodology.spatial'),
      description: t('methodology.spatialDesc'),
      color: 'from-geo-green-light to-geo-green',
      iconColor: 'text-geo-green-light',
    },
  ];

  return (
    <section id="methodology" className="section-padding bg-geo-graphite relative overflow-hidden" ref={ref}>
      {/* Background Effect */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-geo-purple/10 blur-3xl" />
      </div>

      <div className="container-narrow relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-geo-green font-mono text-sm tracking-widest uppercase">
            {t('methodology.title')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4">
            {t('methodology.subtitle')}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {methodologies.map((method, index) => (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.15 }}
              className="group"
            >
              <div className="card-elevated p-8 hover-lift h-full">
                <div className="flex items-start gap-5">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${method.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <method.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 group-hover:text-geo-purple transition-colors">
                      {method.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {method.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
