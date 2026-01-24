import { MapPin, Heart } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border">
      <div className="container-narrow">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-geo-purple to-geo-green flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-medium">Renato Perini</span>
          </div>

          <p className="text-sm text-muted-foreground flex items-center gap-1">
            © {currentYear} {t('footer.rights')}
          </p>

          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-geo-purple fill-geo-purple" /> in Brasil
          </p>
        </div>
      </div>
    </footer>
  );
};
