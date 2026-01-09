'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface LiveChatWidgetProps {
  className?: string;
}

const LiveChatWidget: React.FC<LiveChatWidgetProps> = ({ className = '' }) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    setIsHydrated(true);
    
    const checkOnlineStatus = () => {
      const now = new Date();
      const day = now.getDay();
      const hour = now.getHours();
      
      const isWeekday = day >= 1 && day <= 5;
      const isSaturday = day === 6;
      const isWeekdayHours = hour >= 9 && hour < 18;
      const isSaturdayHours = hour >= 10 && hour < 14;
      
      setIsOnline((isWeekday && isWeekdayHours) || (isSaturday && isSaturdayHours));
    };
    
    checkOnlineStatus();
    const interval = setInterval(checkOnlineStatus, 60000);
    
    return () => clearInterval(interval);
  }, []);

  const toggleChat = () => {
    if (!isHydrated) return;
    setIsOpen(!isOpen);
  };

  if (!isHydrated) {
    return null;
  }

  return (
    <div className={`fixed bottom-6 right-6 z-50 ${className}`}>
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 bg-card border border-border rounded-xl shadow-brand-lg overflow-hidden">
          <div className="bg-primary text-primary-foreground p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                  <Icon name="ChatBubbleLeftRightIcon" size={20} />
                </div>
                {isOnline && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-primary" />
                )}
              </div>
              <div>
                <div className="font-semibold">MoneyWay Support</div>
                <div className="text-xs opacity-90">
                  {isOnline ? 'Online - We\'ll respond shortly' : 'Offline - Leave a message'}
                </div>
              </div>
            </div>
            <button
              onClick={toggleChat}
              className="p-1 hover:bg-primary-foreground/10 rounded transition-smooth"
            >
              <Icon name="XMarkIcon" size={20} />
            </button>
          </div>

          <div className="p-6 bg-surface h-80 overflow-y-auto">
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name="UserIcon" size={16} className="text-primary" />
                </div>
                <div className="flex-1">
                  <div className="bg-card border border-border rounded-lg p-3 text-sm">
                    <p className="text-foreground mb-2">
                      Hello! 👋 Welcome to MoneyWay Africa.
                    </p>
                    <p className="text-text-secondary">
                      How can we help you today?
                    </p>
                  </div>
                  <div className="text-xs text-text-secondary mt-1">Just now</div>
                </div>
              </div>

              <div className="space-y-2">
                <button className="w-full text-left bg-card border border-border rounded-lg p-3 text-sm hover:border-primary hover:bg-primary/5 transition-smooth">
                  <div className="flex items-center gap-2">
                    <Icon name="QuestionMarkCircleIcon" size={16} className="text-primary" />
                    <span className="text-foreground">I have a question about content</span>
                  </div>
                </button>
                <button className="w-full text-left bg-card border border-border rounded-lg p-3 text-sm hover:border-primary hover:bg-primary/5 transition-smooth">
                  <div className="flex items-center gap-2">
                    <Icon name="DocumentTextIcon" size={16} className="text-primary" />
                    <span className="text-foreground">I want to submit an article</span>
                  </div>
                </button>
                <button className="w-full text-left bg-card border border-border rounded-lg p-3 text-sm hover:border-primary hover:bg-primary/5 transition-smooth">
                  <div className="flex items-center gap-2">
                    <Icon name="BriefcaseIcon" size={16} className="text-primary" />
                    <span className="text-foreground">Partnership inquiry</span>
                  </div>
                </button>
                <button className="w-full text-left bg-card border border-border rounded-lg p-3 text-sm hover:border-primary hover:bg-primary/5 transition-smooth">
                  <div className="flex items-center gap-2">
                    <Icon name="ChatBubbleLeftEllipsisIcon" size={16} className="text-primary" />
                    <span className="text-foreground">Something else</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-border bg-background">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 bg-surface border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-smooth">
                <Icon name="PaperAirplaneIcon" size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={toggleChat}
        className="w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-brand-lg hover:bg-primary/90 transition-smooth flex items-center justify-center relative"
      >
        {isOpen ? (
          <Icon name="XMarkIcon" size={24} />
        ) : (
          <>
            <Icon name="ChatBubbleLeftRightIcon" size={24} />
            {isOnline && (
              <div className="absolute top-0 right-0 w-4 h-4 bg-success rounded-full border-2 border-background animate-pulse" />
            )}
          </>
        )}
      </button>
    </div>
  );
};

export default LiveChatWidget;