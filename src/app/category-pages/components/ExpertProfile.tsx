import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface ExpertProfileProps {
  name: string;
  title: string;
  bio: string;
  avatar: string;
  avatarAlt: string;
  expertise: string[];
  articleCount: number;
}

const ExpertProfile = ({
  name,
  title,
  bio,
  avatar,
  avatarAlt,
  expertise,
  articleCount
}: ExpertProfileProps) => {
  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:shadow-brand transition-smooth">
      <div className="flex items-start gap-4 mb-4">
        <AppImage
          src={avatar}
          alt={avatarAlt}
          className="w-16 h-16 rounded-full object-cover flex-shrink-0"
        />
        <div className="flex-1">
          <h3 className="text-lg font-bold text-foreground mb-1">{name}</h3>
          <p className="text-sm text-text-secondary mb-2">{title}</p>
          <div className="flex items-center gap-2 text-sm text-primary">
            <Icon name="DocumentTextIcon" size={16} />
            <span>{articleCount} Articles</span>
          </div>
        </div>
      </div>

      <p className="text-sm text-text-secondary mb-4 line-clamp-3">
        {bio}
      </p>

      <div className="flex flex-wrap gap-2">
        {expertise.map((skill, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ExpertProfile;