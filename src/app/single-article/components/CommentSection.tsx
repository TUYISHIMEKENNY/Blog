'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Comment {
  id: number;
  author: string;
  avatar: string;
  alt: string;
  date: string;
  text: string;
  likes: number;
}

interface CommentSectionProps {
  articleTitle: string;
}

export default function CommentSection({ articleTitle }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);

    const mockComments: Comment[] = [
    {
      id: 1,
      author: "Amara Okafor",
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a0ea65bb-1763296441079.png",
      alt: "Professional headshot of Nigerian woman with braided hair in green blouse",
      date: "2 days ago",
      text: "This article really helped me understand mobile money security better. I've already implemented some of these tips!",
      likes: 12
    },
    {
      id: 2,
      author: "Kwame Mensah",
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1fdcca27f-1763292183642.png",
      alt: "Professional headshot of Ghanaian man with short hair in blue shirt",
      date: "5 days ago",
      text: "Great insights on financial planning. The examples from African contexts make it so much more relatable.",
      likes: 8
    },
    {
      id: 3,
      author: "Fatima Hassan",
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a61ee391-1763293580442.png",
      alt: "Professional headshot of Kenyan woman with hijab in white top",
      date: "1 week ago",
      text: "Could you write more about investment opportunities for small business owners in East Africa?",
      likes: 15
    }];


    setComments(mockComments);
  }, []);

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isHydrated || !newComment.trim()) return;

    const comment: Comment = {
      id: comments.length + 1,
      author: "You",
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_11b1f3910-1764154834906.png",
      alt: "User profile avatar",
      date: "Just now",
      text: newComment,
      likes: 0
    };

    setComments([comment, ...comments]);
    setNewComment('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Comments ({comments.length})
        </h2>
        <p className="text-text-secondary">
          Join the conversation and share your thoughts
        </p>
      </div>

      {/* Comment Form */}
      <form onSubmit={handleSubmitComment} className="mb-8">
        <div className="bg-card border border-border rounded-lg p-4">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Share your thoughts..."
            className="w-full min-h-[100px] bg-transparent text-foreground placeholder:text-text-secondary resize-none focus:outline-none"
            disabled={!isHydrated} />

          <div className="flex justify-end mt-4">
            <button
              type="submit"
              disabled={!isHydrated || !newComment.trim()}
              className="px-6 py-2 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-smooth disabled:opacity-50 disabled:cursor-not-allowed">

              Post Comment
            </button>
          </div>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.map((comment) =>
        <div key={comment.id} className="bg-card border border-border rounded-lg p-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-muted flex-shrink-0">
                <img
                src={comment.avatar}
                alt={comment.alt}
                className="w-full h-full object-cover" />

              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-foreground">
                    {comment.author}
                  </span>
                  <span className="text-sm text-text-secondary">
                    {comment.date}
                  </span>
                </div>

                <p className="text-text-primary mb-3 leading-relaxed">
                  {comment.text}
                </p>

                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-1 text-text-secondary hover:text-primary transition-smooth">
                    <Icon name="HandThumbUpIcon" size={18} />
                    <span className="text-sm">{comment.likes}</span>
                  </button>
                  <button className="text-sm text-text-secondary hover:text-primary transition-smooth">
                    Reply
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>);

}