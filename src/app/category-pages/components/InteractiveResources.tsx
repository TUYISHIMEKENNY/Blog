import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface Resource {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: string;
  link: string;
}

interface InteractiveResourcesProps {
  resources: Resource[];
}

const InteractiveResources = ({ resources }: InteractiveResourcesProps) => {
  const typeColors = {
    calculator: 'bg-primary/10 text-primary',
    template: 'bg-accent/10 text-accent',
    guide: 'bg-trust/10 text-trust',
    framework: 'bg-success/10 text-success'
  };

  return (
    <div className="bg-surface border border-border rounded-xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
          <Icon name="WrenchScrewdriverIcon" size={20} className="text-accent" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-foreground">Interactive Resources</h3>
          <p className="text-sm text-text-secondary">Tools to help you take action</p>
        </div>
      </div>

      <div className="space-y-3">
        {resources.map((resource) => (
          <Link
            key={resource.id}
            href={resource.link}
            className="block p-4 bg-card border border-border rounded-lg hover:shadow-brand transition-smooth group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-smooth">
                <Icon name={resource.icon as any} size={24} className="text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-foreground group-hover:text-primary transition-smooth">
                    {resource.title}
                  </h4>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${typeColors[resource.type as keyof typeof typeColors]}`}>
                    {resource.type}
                  </span>
                </div>
                <p className="text-sm text-text-secondary line-clamp-2">
                  {resource.description}
                </p>
              </div>
              <Icon 
                name="ArrowRightIcon" 
                size={20} 
                className="text-text-secondary group-hover:text-primary group-hover:translate-x-1 transition-smooth flex-shrink-0" 
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default InteractiveResources;