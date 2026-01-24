import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

interface DataSource {
  name: string;
  logo: string;
  description: string;
}

export const DataSourcesSection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const dataSources: DataSource[] = [
    {
      name: 'QGIS',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/QGIS_logo%2C_2017.svg/1200px-QGIS_logo%2C_2017.svg.png',
      description: t('data.qgis'),
    },
    {
      name: 'IBGE',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Logotipo_do_IBGE.svg/1200px-Logotipo_do_IBGE.svg.png',
      description: t('data.ibge'),
    },
    {
      name: 'DNIT',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Logotipo_do_DNIT.svg/1200px-Logotipo_do_DNIT.svg.png',
      description: t('data.dnit'),
    },
    {
      name: 'ANA',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Logotipo_da_ANA.svg/1200px-Logotipo_da_ANA.svg.png',
      description: t('data.ana'),
    },
    {
      name: 'Copernicus',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Copernicus_Programme_Logo.svg/1200px-Copernicus_Programme_Logo.svg.png',
      description: t('data.copernicus'),
    },
    {
      name: 'Google Satellite',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Google_Earth_icon.svg/1200px-Google_Earth_icon.svg.png',
      description: t('data.google'),
    },
  ];

  return (
    <section id="data" className="section-padding" ref={ref}>
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-geo-purple font-mono text-sm tracking-widest uppercase">
            {t('data.title')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">
            {t('data.subtitle')}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {dataSources.map((source, index) => (
            <motion.div
              key={source.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="group relative"
            >
              <div className="card-elevated p-6 hover-lift flex flex-col items-center justify-center h-32">
                <img
                  src={source.logo}
                  alt={source.name}
                  className="h-12 w-auto object-contain filter brightness-0 invert opacity-70 group-hover:opacity-100 transition-opacity"
                />
                <p className="mt-3 text-xs text-muted-foreground font-medium">{source.name}</p>
              </div>

              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-4 py-2 bg-card border border-border rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 w-48 text-center">
                <p className="text-xs text-muted-foreground">{source.description}</p>
                <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 bg-card border-b border-r border-border rotate-45" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
