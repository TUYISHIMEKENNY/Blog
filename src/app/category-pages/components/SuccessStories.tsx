import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Story {
  id: string;
  name: string;
  location: string;
  achievement: string;
  quote: string;
  image: string;
  alt: string;
  currency: string;
  amount: string;
}

interface SuccessStoriesProps {
  stories: Story[];
}

const SuccessStories = ({ stories }: SuccessStoriesProps) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
          <Icon name="TrophyIcon" size={20} className="text-success" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-foreground">Success Stories</h3>
          <p className="text-sm text-text-secondary">Real results from our community</p>
        </div>
      </div>

      <div className="space-y-4">
        {stories.map((story) => (
          <div
            key={story.id}
            className="bg-card border border-border rounded-xl p-6 hover:shadow-brand transition-smooth"
          >
            <div className="flex items-start gap-4 mb-4">
              <AppImage
                src={story.image}
                alt={story.alt}
                className="w-16 h-16 rounded-full object-cover flex-shrink-0"
              />
              <div className="flex-1">
                <h4 className="font-bold text-foreground mb-1">{story.name}</h4>
                <div className="flex items-center gap-2 text-sm text-text-secondary mb-2">
                  <Icon name="MapPinIcon" size={14} />
                  <span>{story.location}</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-success/10 text-success rounded-full text-sm font-medium">
                  <Icon name="CheckCircleIcon" size={16} variant="solid" />
                  {story.achievement}
                </div>
              </div>
            </div>

            <blockquote className="relative pl-6 border-l-4 border-primary">
              <Icon 
                name="ChatBubbleLeftIcon" 
                size={20} 
                className="absolute -left-2 -top-1 text-primary/30" 
              />
              <p className="text-text-secondary italic">"{story.quote}"</p>
            </blockquote>

            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-text-secondary">Financial Impact:</span>
                <span className="font-bold text-primary text-lg">
                  {story.currency} {story.amount}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuccessStories;