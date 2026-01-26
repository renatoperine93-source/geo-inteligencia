import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { MapCard } from './MapCard';
import mapDensidade from '@/assets/map-densidade.png';
import mapDeclividade from '@/assets/map-declividade.png';
import mapWales from '@/assets/map-wales.png';

type Category = 'all' | 'location' | 'thematic' | 'analytical' | 'artistic';

export const PortfolioSection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const categories: { key: Category; label: string }[] = [
    { key: 'all', label: 'Todos' },
    { key: 'location', label: t('portfolio.location') },
    { key: 'thematic', label: t('portfolio.thematic') },
    { key: 'analytical', label: t('portfolio.analytical') },
    { key: 'artistic', label: t('portfolio.artistic') },
  ];

  const maps = [
    {
      id: 1,
      image: mapDensidade,
      title: t('map1.title'),
      category: 'analytical' as Category,
      categoryLabel: t('portfolio.analytical'),
      objective: t('map1.objective'),
      data: t('map1.data'),
      analysis: t('map1.analysis'),
      application: t('map1.application'),
    },
    {
      id: 2,
      image: mapDeclividade,
      title: t('map2.title'),
      category: 'analytical' as Category,
      categoryLabel: t('portfolio.analytical'),
      objective: t('map2.objective'),
      data: t('map2.data'),
      analysis: t('map2.analysis'),
      application: t('map2.application'),
    },
    {
      id: 3,
      image: mapWales,
      title: t('map3.title'),
      category: 'artistic' as Category,
      categoryLabel: t('portfolio.artistic'),
      objective: t('map3.objective'),
      data: t('map3.data'),
      analysis: t('map3.analysis'),
      application: t('map3.application'),
    },
  ];

  const filteredMaps = activeCategory === 'all' 
    ? maps 
    : maps.filter(map => map.category === activeCategory);

  return (
    <section id="portfolio" className="section-padding bg-geo-graphite" ref={ref}>
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-geo-green font-mono text-sm tracking-widest uppercase">
            {t('portfolio.title')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">
            {t('portfolio.subtitle')}
          </h2>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat.key
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Maps Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6"
        >
          {filteredMaps.map((map, index) => (
            <motion.div
              key={map.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <MapCard
                image={map.image}
                title={map.title}
                category={map.categoryLabel}
                objective={map.objective}
                data={map.data}
                analysis={map.analysis}
                application={map.application}
              />
            </motion.div>
          ))}
        </motion.div>

        {filteredMaps.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-muted-foreground py-12"
          >
            Mapas desta categoria em breve...
          </motion.p>
        )}
      </div>
    </section>
  );
};
