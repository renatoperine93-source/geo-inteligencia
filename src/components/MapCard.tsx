import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, X, Target, Database, BarChart3, Briefcase } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface MapCardProps {
  image: string;
  title: string;
  category: string;
  objective: string;
  data: string;
  analysis: string;
  application: string;
}

export const MapCard = ({ image, title, category, objective, data, analysis, application }: MapCardProps) => {
  const { t } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.div
        className="relative group cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => setIsModalOpen(true)}
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
      >
        {/* Card */}
        <div className="card-elevated overflow-hidden">
          {/* Image Container */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
            
            {/* Category Badge */}
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full bg-geo-purple/80 text-primary-foreground text-xs font-medium backdrop-blur-sm">
                {category}
              </span>
            </div>

            {/* Zoom Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isHovered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center"
            >
              <ZoomIn className="w-5 h-5 text-foreground" />
            </motion.div>
          </div>

          {/* Title */}
          <div className="p-4">
            <h3 className="font-semibold text-foreground line-clamp-2">{title}</h3>
          </div>

          {/* Hover Info Panel */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute inset-0 bg-background/95 backdrop-blur-md p-6 flex flex-col justify-center"
              >
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Target className="w-4 h-4 text-geo-purple mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">{t('portfolio.objective')}</p>
                      <p className="text-sm text-foreground line-clamp-2">{objective}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Database className="w-4 h-4 text-geo-green mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">{t('portfolio.data')}</p>
                      <p className="text-sm text-foreground line-clamp-2">{data}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Briefcase className="w-4 h-4 text-geo-purple-light mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">{t('portfolio.application')}</p>
                      <p className="text-sm text-foreground line-clamp-2">{application}</p>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-geo-purple mt-4 text-center">{t('portfolio.viewDetails')}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Full Screen Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95 backdrop-blur-lg"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
            >
              <X className="w-6 h-6 text-foreground" />
            </motion.button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-6xl w-full max-h-[90vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Image */}
                <div className="lg:col-span-2">
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-auto rounded-xl"
                  />
                </div>

                {/* Info Panel */}
                <div className="space-y-6">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-geo-purple text-primary-foreground text-xs font-medium">
                      {category}
                    </span>
                    <h2 className="text-2xl font-bold mt-4">{title}</h2>
                  </div>

                  <div className="space-y-4">
                    <div className="card-elevated p-4">
                      <div className="flex items-center gap-2 text-geo-purple mb-2">
                        <Target className="w-4 h-4" />
                        <span className="text-sm font-medium">{t('portfolio.objective')}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{objective}</p>
                    </div>

                    <div className="card-elevated p-4">
                      <div className="flex items-center gap-2 text-geo-green mb-2">
                        <Database className="w-4 h-4" />
                        <span className="text-sm font-medium">{t('portfolio.data')}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{data}</p>
                    </div>

                    <div className="card-elevated p-4">
                      <div className="flex items-center gap-2 text-geo-purple-light mb-2">
                        <BarChart3 className="w-4 h-4" />
                        <span className="text-sm font-medium">{t('portfolio.analysis')}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{analysis}</p>
                    </div>

                    <div className="card-elevated p-4">
                      <div className="flex items-center gap-2 text-geo-green-light mb-2">
                        <Briefcase className="w-4 h-4" />
                        <span className="text-sm font-medium">{t('portfolio.application')}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{application}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
