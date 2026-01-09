import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Story {
  id: number;
  name: string;
  location: string;
  achievement: string;
  story: string;
  image: string;
  alt: string;
  metric: string;
  metricValue: string;
}

interface SuccessStoriesProps {
  className?: string;
}

const SuccessStories = ({ className = '' }: SuccessStoriesProps) => {
  const stories: Story[] = [
  {
    id: 1,
    name: "Chioma Adebayo",
    location: "Lagos, Nigeria",
    achievement: "Built ₦2M Emergency Fund",
    story: "After following MoneyWay Africa's budgeting guides, I transformed my spending habits and built a solid emergency fund in just 18 months. The practical tips made all the difference!",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1187dae40-1763298919032.png",
    alt: "Smiling Nigerian woman in professional blue blazer with natural hair in modern office setting",
    metric: "Savings Growth",
    metricValue: "300%"
  },
  {
    id: 2,
    name: "Kwesi Boateng",
    location: "Accra, Ghana",
    achievement: "Launched Successful Side Hustle",
    story: "The entrepreneurship articles gave me the confidence to start my digital marketing agency. Now I'm earning ₵8,000 monthly on top of my day job!",
    image: "https://images.unsplash.com/photo-1495431547485-fea8efe3d714",
    alt: "Young Ghanaian man in casual white shirt smiling confidently with arms crossed outdoors",
    metric: "Monthly Income",
    metricValue: "₵8,000"
  },
  {
    id: 3,
    name: "Amina Mwangi",
    location: "Nairobi, Kenya",
    achievement: "Started Investing Journey",
    story: "I was intimidated by investing until I found MoneyWay Africa. Their beginner guides helped me start with just KSh 5,000, and my portfolio has grown 45% in one year!",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c3f1aeb1-1763298919911.png",
    alt: "Professional Kenyan woman in elegant green dress with confident smile in bright office space",
    metric: "Portfolio Growth",
    metricValue: "45%"
  }];


  return (
    <section className={`bg-background py-16 lg:py-24 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 rounded-full mb-4">
            <Icon name="TrophyIcon" size={20} className="text-success" />
            <span className="text-sm font-semibold text-success">Success Stories</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Real People, Real Results
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Join thousands of Africans who have transformed their financial lives
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {stories.map((story) =>
          <div
            key={story.id}
            className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-brand-lg transition-smooth">

              {/* Image */}
              <div className="relative h-64 overflow-hidden bg-muted">
                <AppImage
                src={story.image}
                alt={story.alt}
                className="w-full h-full object-cover" />

                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center">
                      <Icon name="CheckIcon" size={24} className="text-white" />
                    </div>
                    <div>
                      <p className="text-white font-bold">{story.name}</p>
                      <p className="text-white/80 text-sm">{story.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Icon name="StarIcon" size={20} className="text-warning" />
                  <h3 className="text-lg font-bold text-foreground">
                    {story.achievement}
                  </h3>
                </div>
                
                <p className="text-text-secondary mb-6 italic">
                  "{story.story}"
                </p>

                {/* Metric */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-sm text-text-secondary">{story.metric}</span>
                  <span className="text-2xl font-bold text-success">{story.metricValue}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center bg-gradient-to-r from-primary/10 via-accent/10 to-success/10 rounded-2xl p-8 lg:p-12">
          <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
            Ready to Write Your Success Story?
          </h3>
          <p className="text-lg text-text-secondary mb-6 max-w-2xl mx-auto">
            Join our community and start your journey to financial empowerment today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#newsletter"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-smooth shadow-brand">

              Subscribe to Newsletter
              <Icon name="EnvelopeIcon" size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>);

};

export default SuccessStories;