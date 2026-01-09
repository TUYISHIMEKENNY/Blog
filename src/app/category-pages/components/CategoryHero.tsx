import Icon from '@/components/ui/AppIcon';

interface CategoryHeroProps {
  title: string;
  description: string;
  icon: string;
  articleCount: number;
  bgGradient: string;
}

const CategoryHero = ({ title, description, icon, articleCount, bgGradient }: CategoryHeroProps) => {
  return (
    <div className={`relative ${bgGradient} rounded-2xl p-8 lg:p-12 mb-8 overflow-hidden`}>
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24" />
      
      <div className="relative z-10 max-w-4xl">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
            <Icon name={icon as any} size={32} className="text-white" />
          </div>
          <div className="px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full">
            <span className="text-white text-sm font-medium">{articleCount} Articles</span>
          </div>
        </div>
        
        <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
          {title}
        </h1>
        <p className="text-lg lg:text-xl text-white/90 max-w-3xl">
          {description}
        </p>
      </div>
    </div>
  );
};

export default CategoryHero;