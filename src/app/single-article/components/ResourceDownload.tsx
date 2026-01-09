'use client';

import { useState, useEffect } from 'react';
import Icon from '../components/ui/AppIcon';

interface Resource {
  id: number;
  title: string;
  description: string;
  type: string;
  size: string;
  downloads: number;
}

export default function ResourceDownload() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);

    const mockResources: Resource[] = [
      {
        id: 1,
        title: "Monthly Budget Template",
        description: "Track your income and expenses with this comprehensive budgeting spreadsheet",
        type: "Excel",
        size: "245 KB",
        downloads: 1247
      },
      {
        id: 2,
        title: "Financial Goals Planner",
        description: "Set and achieve your financial goals with this step-by-step planning guide",
        type: "PDF",
        size: "1.2 MB",
        downloads: 892
      },
      {
        id: 3,
        title: "Investment Calculator",
        description: "Calculate potential returns on your investments with different scenarios",
        type: "Excel",
        size: "180 KB",
        downloads: 1563
      }
    ];

    setResources(mockResources);
  }, []);

  const handleDownload = (resourceId: number) => {
    if (!isHydrated) return;
    
    const resource = resources.find(r => r.id === resourceId);
    if (resource) {
      alert(`Downloading ${resource.title}...`);
      const updatedResources = resources.map(r => 
        r.id === resourceId ? { ...r, downloads: r.downloads + 1 } : r
      );
      setResources(updatedResources);
    }
  };

  return (
    <div className="bg-surface py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Downloadable Resources
          </h2>
          <p className="text-text-secondary">
            Free templates and tools to help you on your financial journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {resources.map((resource) => (
            <div
              key={resource.id}
              className="bg-card border border-border rounded-lg p-5 hover:shadow-brand transition-smooth"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="DocumentArrowDownIcon" size={24} className="text-primary" />
                </div>
                <span className="text-xs font-medium text-text-secondary bg-muted px-2 py-1 rounded">
                  {resource.type}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-foreground mb-2">
                {resource.title}
              </h3>

              <p className="text-sm text-text-secondary mb-4 line-clamp-2">
                {resource.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="text-xs text-text-secondary">
                  <span>{resource.size}</span>
                  <span className="mx-2">•</span>
                  <span>{resource.downloads} downloads</span>
                </div>
              </div>

              <button
                onClick={() => handleDownload(resource.id)}
                disabled={!isHydrated}
                className="w-full mt-4 px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-smooth disabled:opacity-50"
              >
                Download
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}