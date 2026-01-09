import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Guideline {
  id: string;
  icon: string;
  title: string;
  description: string;
}

interface ContentSubmissionGuidelinesProps {
  className?: string;
}

const ContentSubmissionGuidelines: React.FC<ContentSubmissionGuidelinesProps> = ({ className = '' }) => {
  const guidelines: Guideline[] = [
    {
      id: '1',
      icon: 'DocumentTextIcon',
      title: 'Original Content',
      description: 'All submissions must be original, unpublished work. We do not accept previously published articles or content submitted to other platforms simultaneously.'
    },
    {
      id: '2',
      icon: 'GlobeAltIcon',
      title: 'African Context',
      description: 'Content should be relevant to African audiences, addressing local financial challenges, opportunities, and cultural contexts specific to the continent.'
    },
    {
      id: '3',
      icon: 'AcademicCapIcon',
      title: 'Educational Value',
      description: 'Articles must provide actionable insights, practical advice, or educational content that helps readers improve their financial literacy and decision-making.'
    },
    {
      id: '4',
      icon: 'CheckCircleIcon',
      title: 'Fact-Checked',
      description: 'All claims, statistics, and financial advice must be backed by credible sources. Include references and citations for data-driven content.'
    },
    {
      id: '5',
      icon: 'UserGroupIcon',
      title: 'Accessible Language',
      description: 'Write in clear, conversational English that\'s easy to understand. Avoid excessive jargon and explain technical terms when necessary.'
    },
    {
      id: '6',
      icon: 'PhotoIcon',
      title: 'Visual Assets',
      description: 'Include high-quality images, infographics, or charts to support your content. Ensure you have rights to use all visual materials.'
    }
  ];

  const submissionTypes = [
    {
      type: 'Guest Articles',
      wordCount: '1,000 - 2,000 words',
      topics: 'Personal finance, entrepreneurship, investment strategies, mobile money, financial technology',
      requirements: 'Author bio, headshot, relevant credentials or experience'
    },
    {
      type: 'Success Stories',
      wordCount: '500 - 1,000 words',
      topics: 'Personal financial achievements, business growth stories, overcoming financial challenges',
      requirements: 'Photos, specific results/metrics, permission to publish'
    },
    {
      type: 'Expert Q&A',
      wordCount: '300 - 800 words',
      topics: 'Specific financial questions, industry insights, professional advice',
      requirements: 'Professional credentials, area of expertise, contact information'
    }
  ];

  return (
    <section className={`py-16 lg:py-20 bg-surface ${className}`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Content Submission Guidelines
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Help us build Africa's most trusted financial education platform by contributing quality content
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {guidelines.map((guideline) => (
            <div
              key={guideline.id}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary hover:shadow-brand transition-smooth"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Icon name={guideline.icon as any} size={24} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {guideline.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {guideline.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-card border border-border rounded-xl p-8 lg:p-12">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Submission Types & Requirements
          </h3>

          <div className="space-y-6">
            {submissionTypes.map((submission, index) => (
              <div
                key={index}
                className="border border-border rounded-lg p-6 hover:border-primary transition-smooth"
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold text-foreground mb-3">
                      {submission.type}
                    </h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-2">
                        <Icon name="DocumentTextIcon" size={18} className="text-primary flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium text-foreground">Word Count: </span>
                          <span className="text-text-secondary">{submission.wordCount}</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Icon name="TagIcon" size={18} className="text-primary flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium text-foreground">Topics: </span>
                          <span className="text-text-secondary">{submission.topics}</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Icon name="ClipboardDocumentCheckIcon" size={18} className="text-primary flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium text-foreground">Requirements: </span>
                          <span className="text-text-secondary">{submission.requirements}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-accent/10 border border-accent/20 rounded-lg p-6">
            <div className="flex items-start gap-3">
              <Icon name="InformationCircleIcon" size={24} className="text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-foreground mb-2">Review Process</h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Our editorial team reviews all submissions within 5-7 business days. We may request revisions or additional information. Accepted content will be scheduled for publication and you'll receive notification with the publish date. Contributors retain copyright but grant MoneyWay Africa non-exclusive rights to publish and promote the content.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentSubmissionGuidelines;