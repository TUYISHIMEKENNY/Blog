'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface SocialShareProps {
  title: string;
  url: string;
}

export default function SocialShare({ title, url }: SocialShareProps) {
  const [shareCount, setShareCount] = useState(0);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
    if (typeof window !== 'undefined') {
      const count = localStorage.getItem(`shareCount_${title}`);
      setShareCount(count ? parseInt(count) : 0);
    }
  }, [title]);

  const handleShare = (platform: string) => {
    if (!isHydrated) return;

    const newCount = shareCount + 1;
    setShareCount(newCount);
    localStorage.setItem(`shareCount_${title}`, newCount.toString());

    const shareUrls: { [key: string]: string } = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`,
    };

    if (shareUrls[platform] && typeof window !== 'undefined') {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
  };

  const handleCopyLink = () => {
    if (!isHydrated || typeof window === 'undefined') return;

    navigator.clipboard.writeText(url);
    alert('Link copied to clipboard!');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 border-t border-border">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Share this article</h3>
          <p className="text-sm text-text-secondary">
            {shareCount} {shareCount === 1 ? 'share' : 'shares'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleShare('twitter')}
            className="flex items-center justify-center w-10 h-10 bg-surface hover:bg-[#1DA1F2] hover:text-white rounded-lg transition-smooth"
            aria-label="Share on Twitter"
          >
            <Icon name="ShareIcon" size={20} />
          </button>

          <button
            onClick={() => handleShare('facebook')}
            className="flex items-center justify-center w-10 h-10 bg-surface hover:bg-[#1877F2] hover:text-white rounded-lg transition-smooth"
            aria-label="Share on Facebook"
          >
            <Icon name="ShareIcon" size={20} />
          </button>

          <button
            onClick={() => handleShare('linkedin')}
            className="flex items-center justify-center w-10 h-10 bg-surface hover:bg-[#0A66C2] hover:text-white rounded-lg transition-smooth"
            aria-label="Share on LinkedIn"
          >
            <Icon name="ShareIcon" size={20} />
          </button>

          <button
            onClick={() => handleShare('whatsapp')}
            className="flex items-center justify-center w-10 h-10 bg-surface hover:bg-[#25D366] hover:text-white rounded-lg transition-smooth"
            aria-label="Share on WhatsApp"
          >
            <Icon name="ChatBubbleLeftRightIcon" size={20} />
          </button>

          <button
            onClick={handleCopyLink}
            className="flex items-center justify-center w-10 h-10 bg-surface hover:bg-muted rounded-lg transition-smooth"
            aria-label="Copy link"
          >
            <Icon name="LinkIcon" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}