import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'pt' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  pt: {
    // Navigation
    'nav.about': 'Sobre',
    'nav.portfolio': 'Portfólio',
    'nav.data': 'Bases de Dados',
    'nav.methodology': 'Metodologia',
    'nav.contact': 'Contato',
    
    // Hero
    'hero.title': 'Inteligências Geográficas',
    'hero.subtitle': 'Geoprocessamento • Análises Espaciais • Cartografia Temática',
    'hero.cta': 'Ver Portfólio',
    
    // About
    'about.title': 'Quem Sou Eu',
    'about.description': 'Sou Renato Perini, formado em Gestão Ambiental com especialização em geoprocessamento e análises espaciais. Minha experiência acadêmica inclui gestão territorial ambiental, com destaque para o desenvolvimento do Plano de Gestão Ambiental Territorial da Bacia do Rio Doce (MG–ES), relacionado ao desastre de Mariana.',
    'about.experience': 'Possuo inglês intermediário, aprimorado durante intercâmbio de idiomas em Los Angeles, CA. Minha atuação não se restringe apenas ao meio ambiente — trabalho com análises espaciais aplicadas a diversos temas: urbano, ambiental, infraestrutura, risco e sociedade.',
    'about.focus': 'Foco em transformar dados geográficos em inteligência para tomada de decisão.',
    
    // Portfolio
    'portfolio.title': 'Portfólio de Mapas',
    'portfolio.subtitle': 'Explore meus trabalhos organizados por categoria',
    'portfolio.location': 'Mapa de Localização',
    'portfolio.thematic': 'Mapa Temático',
    'portfolio.analytical': 'Mapa Analítico',
    'portfolio.artistic': 'Mapa Artístico',
    'portfolio.viewDetails': 'Ver Detalhes',
    'portfolio.objective': 'Objetivo',
    'portfolio.data': 'Dados Utilizados',
    'portfolio.analysis': 'Tipo de Análise',
    'portfolio.application': 'Aplicação',
    
    // Maps
    'map1.title': 'Densidade Demográfica - São Paulo',
    'map1.objective': 'Analisar a distribuição espacial da população no estado de São Paulo.',
    'map1.data': 'Dados censitários IBGE, malha territorial estadual.',
    'map1.analysis': 'Análise de densidade populacional por município.',
    'map1.application': 'Planejamento urbano, políticas públicas, estudos socioambientais.',
    
    'map2.title': 'Análise de Declividade - SC-112',
    'map2.objective': 'Avaliar declividade do terreno em área de deslizamento na rodovia SC-112, km 256.',
    'map2.data': 'Copernicus Topographic DEM, Bandas Sentinel-2 (RGB e banda 8A – NIR).',
    'map2.analysis': 'Processamento de MDE para cálculo de declividade e identificação de áreas de risco.',
    'map2.application': 'Risco geotécnico, infraestrutura viária, prevenção de desastres.',
    
    // Data Sources
    'data.title': 'Bases de Dados',
    'data.subtitle': 'Fontes oficiais utilizadas nas análises',
    'data.qgis': 'Sistema de Informação Geográfica de código aberto',
    'data.ibge': 'Instituto Brasileiro de Geografia e Estatística',
    'data.dnit': 'Departamento Nacional de Infraestrutura de Transportes',
    'data.ana': 'Agência Nacional de Águas e Saneamento Básico',
    'data.copernicus': 'Programa de Observação da Terra da União Europeia',
    'data.dem': 'Modelo Digital de Elevação de alta resolução',
    'data.google': 'Imagens de satélite de alta resolução',
    
    // Methodology
    'methodology.title': 'Metodologia',
    'methodology.subtitle': 'Como transformo dados em inteligência',
    'methodology.sig': 'Sistemas de Informação Geográfica',
    'methodology.sigDesc': 'Utilização do QGIS para processamento, análise e visualização de dados espaciais.',
    'methodology.pdi': 'Processamento Digital de Imagens',
    'methodology.pdiDesc': 'Tratamento e análise de imagens de satélite para extração de informações.',
    'methodology.remote': 'Sensoriamento Remoto',
    'methodology.remoteDesc': 'Aquisição de dados através de sensores orbitais e análise multiespectral.',
    'methodology.spatial': 'Análise Espacial',
    'methodology.spatialDesc': 'Cruzamento de dados e produção de mapas analíticos e temáticos.',
    
    // Contact
    'contact.title': 'Vamos Trabalhar Juntos?',
    'contact.subtitle': 'Interessado em análises espaciais para seu projeto? Entre em contato.',
    'contact.email': 'Enviar E-mail',
    'contact.phone': 'WhatsApp',
    'contact.scan': 'Escaneie para entrar em contato',
    'contact.brazil': 'Atendimento em todo Brasil',
    
    // Footer
    'footer.rights': 'Todos os direitos reservados.',
  },
  en: {
    // Navigation
    'nav.about': 'About',
    'nav.portfolio': 'Portfolio',
    'nav.data': 'Data Sources',
    'nav.methodology': 'Methodology',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.title': 'Geographic Intelligence',
    'hero.subtitle': 'Geoprocessing • Spatial Analysis • Thematic Cartography',
    'hero.cta': 'View Portfolio',
    
    // About
    'about.title': 'About Me',
    'about.description': 'I am Renato Perini, graduated in Environmental Management with specialization in geoprocessing and spatial analysis. My academic experience includes environmental territorial management, highlighting the development of the Environmental Territorial Management Plan for the Rio Doce Basin (MG–ES), related to the Mariana disaster.',
    'about.experience': 'I have intermediate English skills, enhanced during a language exchange in Los Angeles, CA. My work is not restricted to environmental issues — I work with spatial analysis applied to various themes: urban, environmental, infrastructure, risk, and society.',
    'about.focus': 'Focused on transforming geographic data into intelligence for decision-making.',
    
    // Portfolio
    'portfolio.title': 'Map Portfolio',
    'portfolio.subtitle': 'Explore my work organized by category',
    'portfolio.location': 'Location Map',
    'portfolio.thematic': 'Thematic Map',
    'portfolio.analytical': 'Analytical Map',
    'portfolio.artistic': 'Artistic Map',
    'portfolio.viewDetails': 'View Details',
    'portfolio.objective': 'Objective',
    'portfolio.data': 'Data Used',
    'portfolio.analysis': 'Analysis Type',
    'portfolio.application': 'Application',
    
    // Maps
    'map1.title': 'Population Density - São Paulo',
    'map1.objective': 'Analyze the spatial distribution of population in the state of São Paulo.',
    'map1.data': 'IBGE census data, state territorial mesh.',
    'map1.analysis': 'Population density analysis by municipality.',
    'map1.application': 'Urban planning, public policies, socio-environmental studies.',
    
    'map2.title': 'Slope Analysis - SC-112',
    'map2.objective': 'Evaluate terrain slope in a landslide area on highway SC-112, km 256.',
    'map2.data': 'Copernicus Topographic DEM, Sentinel-2 Bands (RGB and band 8A – NIR).',
    'map2.analysis': 'DEM processing for slope calculation and risk area identification.',
    'map2.application': 'Geotechnical risk, road infrastructure, disaster prevention.',
    
    // Data Sources
    'data.title': 'Data Sources',
    'data.subtitle': 'Official sources used in analyses',
    'data.qgis': 'Open source Geographic Information System',
    'data.ibge': 'Brazilian Institute of Geography and Statistics',
    'data.dnit': 'National Department of Transport Infrastructure',
    'data.ana': 'National Water and Sanitation Agency',
    'data.copernicus': 'European Union Earth Observation Programme',
    'data.dem': 'High resolution Digital Elevation Model',
    'data.google': 'High resolution satellite imagery',
    
    // Methodology
    'methodology.title': 'Methodology',
    'methodology.subtitle': 'How I transform data into intelligence',
    'methodology.sig': 'Geographic Information Systems',
    'methodology.sigDesc': 'Using QGIS for processing, analysis, and visualization of spatial data.',
    'methodology.pdi': 'Digital Image Processing',
    'methodology.pdiDesc': 'Treatment and analysis of satellite images for information extraction.',
    'methodology.remote': 'Remote Sensing',
    'methodology.remoteDesc': 'Data acquisition through orbital sensors and multispectral analysis.',
    'methodology.spatial': 'Spatial Analysis',
    'methodology.spatialDesc': 'Data cross-referencing and production of analytical and thematic maps.',
    
    // Contact
    'contact.title': 'Let\'s Work Together?',
    'contact.subtitle': 'Interested in spatial analysis for your project? Get in touch.',
    'contact.email': 'Send Email',
    'contact.phone': 'WhatsApp',
    'contact.scan': 'Scan to get in touch',
    'contact.brazil': 'Service throughout Brazil',
    
    // Footer
    'footer.rights': 'All rights reserved.',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('pt');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
