import React, { useState } from 'react';
import { Send, ThumbsUp, MessageSquare, Flame } from 'lucide-react';
import { PollOption, Comment } from '../types';

interface BentoFanZoneProps {
  initialPoll: PollOption[];
  initialComments: Comment[];
}

export default function BentoFanZone({ initialPoll, initialComments }: BentoFanZoneProps) {
  const [poll, setPoll] = useState<PollOption[]>(initialPoll);
  const [votedId, setVotedId] = useState<string | null>(null);
  
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newComment, setNewComment] = useState('');

  const handleVote = (id: string) => {
    if (votedId) return; // Limit to one vote
    setVotedId(id);

    // Increment vote count and recalculate percentages
    const updatedPoll = poll.map(opt => {
      if (opt.id === id) {
        return { ...opt, votes: opt.votes + 1 };
      }
      return opt;
    });

    const totalVotes = updatedPoll.reduce((sum, opt) => sum + opt.votes, 0);
    const withPercentages = updatedPoll.map(opt => ({
      ...opt,
      percentage: Math.round((opt.votes / totalVotes) * 100)
    }));

    setPoll(withPercentages);
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const msg: Comment = {
      id: `fc-${Date.now()}`,
      author: 'You (Football Fan)',
      avatar: '⚽',
      text: newComment,
      time: 'Just now',
      likes: 0,
      hasLiked: false
    };

    setComments([msg, ...comments]);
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

  return (
    <div className="col-span-12 lg:col-span-8 bg-surface-container-high rounded-2xl overflow-hidden border border-outline-variant/20 shadow-xl flex flex-col md:flex-row h-full font-sans">
      
      {/* Left Column: Poll and Chat */}
      <div className="p-6 md:p-8 flex-grow flex flex-col justify-between space-y-6 md:max-w-[65%]">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Flame className="w-5 h-5 text-primary-container" />
            <h3 className="font-headline text-lg font-black text-on-surface">The Fan Zone</h3>
          </div>
          <p className="text-on-surface-variant text-xs md:text-sm leading-relaxed mb-6">
            Join the global debate. Who has been your Player of the Tournament so far?
          </p>
          
          {/* Poll Options */}
          <div className="space-y-3.5">
            {poll.map((option) => {
              const isSelected = votedId === option.id;
              const hasVoted = votedId !== null;

              return (
                <div
                  key={option.id}
                  onClick={() => handleVote(option.id)}
                  className={`relative overflow-hidden p-3.5 rounded-xl border transition-all duration-300 flex items-center justify-between select-none ${
                    hasVoted ? 'cursor-default' : 'cursor-pointer hover:border-primary-container'
                  } ${
                    isSelected 
                      ? 'border-[#ffd230] bg-[#ffd230]/5' 
                      : 'border-outline-variant/30 bg-surface-container'
                  }`}
                >
                  {/* Progress bar background animation */}
                  {hasVoted && (
                    <div 
                      className={`absolute left-0 top-0 bottom-0 transition-all duration-700 ease-out z-0 ${
                        isSelected ? 'bg-[#ffd230]/15' : 'bg-outline-variant/15'
                      }`}
                      style={{ width: `${option.percentage}%` }}
                    />
                  )}

                  <span className="font-headline text-xs md:text-sm font-bold uppercase text-on-surface relative z-10 flex items-center gap-2">
                    {option.name}
                    {isSelected && (
                      <span className="text-[10px] bg-primary-container text-on-primary-fixed font-sans font-bold px-1.5 py-0.5 rounded">
                        My Vote
                      </span>
                    )}
                  </span>

                  <span className="text-[#ffd230] font-headline text-sm md:text-base font-black relative z-10">
                    {option.percentage}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Fan Chat Feed widget */}
        <div className="space-y-4 pt-4 border-t border-outline-variant/10">
          <div className="flex items-center gap-2 text-xs font-bold text-on-surface-variant">
            <MessageSquare className="w-4 h-4 text-primary-container" />
            <span>Fan Chatter Feed</span>
          </div>

          {/* Comment Form */}
          <form onSubmit={handlePostComment} className="flex gap-2">
            <input
              type="text"
              placeholder="Post a message to the fan wall..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="flex-grow bg-surface-container-low text-on-surface text-xs border border-outline-variant/30 rounded-lg px-3 py-2 focus:outline-none focus:border-primary-container"
            />
            <button
              type="submit"
              className="bg-[#ffd230] hover:bg-[#ffe084] text-on-primary font-bold text-[10px] uppercase tracking-wider px-3 py-2 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Send className="w-3 h-3" />
              <span>Post</span>
            </button>
          </form>

          {/* Chat Scrolling Area */}
          <div className="max-h-36 overflow-y-auto custom-scrollbar space-y-2.5">
            {comments.map((comment) => (
              <div key={comment.id} className="text-xs bg-surface-container-high/45 p-2 rounded-lg border border-outline-variant/10 flex justify-between items-start gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 font-bold">
                    <span>{comment.avatar}</span>
                    <span className="text-on-surface">{comment.author}</span>
                    <span className="text-[9px] text-on-surface-variant font-mono font-medium">({comment.time})</span>
                  </div>
                  <p className="text-on-surface-variant text-[11px] leading-relaxed">
                    {comment.text}
                  </p>
                </div>
                
                <button
                  onClick={() => handleLikeComment(comment.id)}
                  className={`flex items-center gap-1 text-[9px] font-mono font-bold pt-0.5 transition-colors cursor-pointer ${
                    comment.hasLiked ? 'text-[#ffd230]' : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <ThumbsUp className="w-3 h-3" />
                  <span>{comment.likes}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Supporter face paint collage */}
      <div 
        className="hidden md:block w-[35%] bg-cover bg-center min-h-[300px] border-l border-outline-variant/20 relative"
        style={{ 
          backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB96PFtEohgdMdx8d56b5C3GR6TNEDG8pLpxVIHA2gzrGzE8MSZrpwnxrkWGggbnOms7q9_W9GTkl_9LKAJ10cWoAsiLDA-BHYBmtv9wx33wlhEbbpAzDx5hG0SGr4AqjAgONgBJ90AVylrw-_HxvDMPFpUntZAAWAPTYX7_8Qf8d_h9R-Irbj0IOgmgY6qQPxGK1WmXa3NVc2EZTvm02T0VtvY0X-dWAIdxNh9y-4PKHlFMo0mfH-WpNrvjJVjexAH2Ezd_igkEtE')" 
        }}
        referrerPolicy="no-referrer"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-surface-container-high/40 via-transparent to-transparent"></div>
      </div>

    </div>
  );
}
