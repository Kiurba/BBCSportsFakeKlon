import React, { useState } from 'react';
import { X, Heart, MessageSquare, Send, ThumbsUp } from 'lucide-react';
import { Story, Comment } from '../types';

interface NewsModalProps {
  isOpen: boolean;
  onClose: () => void;
  story: Story | null;
}

export default function NewsModal({ isOpen, onClose, story }: NewsModalProps) {
  if (!isOpen || !story) return null;

  const [comments, setComments] = useState<Comment[]>(story.comments || []);
  const [newComment, setNewComment] = useState('');
  const [likesCount, setLikesCount] = useState(story.comments.length * 35 + 240); // Base likes
  const [hasLikedStory, setHasLikedStory] = useState(false);

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: `myc-${Date.now()}`,
      author: 'You (Football Fan)',
      avatar: '🌟',
      text: newComment,
      time: 'Just now',
      likes: 0,
      hasLiked: false
    };

    setComments([comment, ...comments]);
    setNewComment('');
  };

  const handleLikeComment = (id: string) => {
    setComments(comments.map(c => {
      if (c.id === id) {
        const hasLiked = !c.hasLiked;
        return {
          ...c,
          hasLiked,
          likes: hasLiked ? c.likes + 1 : c.likes - 1
        };
      }
      return c;
    }));
  };

  const handleLikeStory = () => {
    if (hasLikedStory) {
      setLikesCount(likesCount - 1);
    } else {
      setLikesCount(likesCount + 1);
    }
    setHasLikedStory(!hasLikedStory);
  };

  // Map category to styles
  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'BREAKING': return 'bg-error text-on-error';
      case 'ANALYSIS': return 'bg-secondary-container text-white';
      case 'PREDICTION': return 'bg-[#00daf3]/20 text-[#00daf3]';
      default: return 'bg-primary-container text-on-primary-fixed';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-3xl bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/30 shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Top Header */}
        <div className="flex justify-between items-center px-6 py-4 bg-surface-container-high border-b border-outline-variant/20 flex-shrink-0">
          <div className="flex items-center gap-3">
            <span className={`px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded-sm ${getCategoryColor(story.category)}`}>
              {story.category}
            </span>
            <span className="text-xs text-on-surface-variant font-medium uppercase font-mono">{story.time}</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-surface-container-highest rounded-full text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            title="Close article reader"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body - Scrollable */}
        <div className="flex-grow overflow-y-auto custom-scrollbar">
          
          {/* Article Header Image */}
          <div className="relative w-full h-64 md:h-80 bg-black">
            <img 
              src={story.thumbnail} 
              alt={story.title} 
              className="w-full h-full object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent"></div>
            
            <div className="absolute bottom-6 left-6 right-6">
              <h1 className="font-headline text-2xl md:text-3.5xl font-black text-on-surface leading-tight tracking-tight drop-shadow-md">
                {story.title}
              </h1>
            </div>
          </div>

          <div className="p-6 md:p-8 space-y-6">
            {/* Story Meta */}
            <div className="flex justify-between items-center pb-4 border-b border-outline-variant/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-fixed font-headline font-black flex items-center justify-center text-sm">
                  BBC
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface">BBC Sport Journalist</p>
                  <p className="text-[10px] text-on-surface-variant">Verified Reporter • Football Division</p>
                </div>
              </div>

              {/* Likes counter for article */}
              <button 
                onClick={handleLikeStory}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                  hasLikedStory 
                    ? 'bg-[#ffd230]/10 border-[#ffd230] text-[#ffd230]' 
                    : 'border-outline-variant/30 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                }`}
              >
                <Heart className={`w-4 h-4 ${hasLikedStory ? 'fill-current' : ''}`} />
                <span className="text-xs font-bold font-mono">{likesCount}</span>
              </button>
            </div>

            {/* Article Content */}
            <div className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed space-y-4 whitespace-pre-line border-b border-outline-variant/20 pb-6">
              {story.content}
            </div>

            {/* Comments Section Header */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-[#ffd230]" />
                <h3 className="font-headline text-lg font-bold text-on-surface">
                  Reader Comments ({comments.length})
                </h3>
              </div>

              {/* Comment Form */}
              <form onSubmit={handlePostComment} className="flex gap-2.5">
                <input
                  type="text"
                  placeholder="Share your thoughts on this story..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="flex-grow bg-surface-container-low text-on-surface text-sm border border-outline-variant/30 rounded-xl px-4 py-2.5 focus:outline-none focus:border-primary-container"
                />
                <button
                  type="submit"
                  className="bg-primary-container text-on-primary font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl hover:opacity-90 flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </form>

              {/* Comments Feed List */}
              <div className="space-y-3 pt-2">
                {comments.length === 0 ? (
                  <p className="text-center py-6 text-xs text-on-surface-variant">
                    Be the first to leave a comment!
                  </p>
                ) : (
                  comments.map((comment) => (
                    <div key={comment.id} className="p-3 bg-surface-container-high rounded-xl border border-outline-variant/10 space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{comment.avatar}</span>
                          <span className="font-bold text-on-surface">{comment.author}</span>
                          <span className="text-[10px] text-on-surface-variant font-mono">({comment.time})</span>
                        </div>
                        <button
                          onClick={() => handleLikeComment(comment.id)}
                          className={`flex items-center gap-1 text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                            comment.hasLiked ? 'text-[#ffd230]' : 'text-on-surface-variant hover:text-on-surface'
                          }`}
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span>{comment.likes}</span>
                        </button>
                      </div>
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        {comment.text}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
