import { useState } from 'react';
import { Play } from 'lucide-react';
import { Story } from '../types';

interface BentoStoriesProps {
  stories: Story[];
  onSelectStory: (story: Story) => void;
  onPlayAnalysis: () => void;
}

export default function BentoStories({ stories, onSelectStory, onPlayAnalysis }: BentoStoriesProps) {
  const [visibleCount, setVisibleCount] = useState(3);

  const regularStories = stories.filter(s => s.id !== 's-breaking' && s.id !== 's-analysis');
  const hasMore = regularStories.length > visibleCount;

  const handleShowMore = () => {
    setVisibleCount(prev => Math.min(prev + 2, regularStories.length));
  };

  return (
    <div className="grid grid-cols-12 gap-6 mb-12">
      
      {/* Featured Analysis Video Card (Span 8) */}
      <div 
        onClick={onPlayAnalysis}
        className="col-span-12 lg:col-span-8 bg-surface-container rounded-2xl overflow-hidden relative group cursor-pointer border border-outline-variant/20 hover:border-[#ffd230]/40 transition-all shadow-xl"
      >
        <div className="aspect-video w-full relative">
          {/* Cover image */}
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcQj0vkfZSKXkC4T3feU4K7a4KNwHrsJTrez9KYGPDPpc1hKzsAk7OH0XkLw0OgEwzM-_BQOT7kSd9wNocAFlWnbi69zKLi4onwVVmb9PBmseazF_0trK-S6694sIDgFcC1Nbb5_Ka7s9JiKsKhh-A2fYoNtM9DxHq7dEagYcAxOanrsFAfhH7WfRgJQ6QU4aH4S9Q4ftuAIpAciAa2-3teE1l0JLZSMmnyJlDw2jbjW3FJRsUIlVzGyYVGkT7tSgJo07W0-yLVaY" 
            alt="Gary Lineker and Alan Shearer Tactical Analysis"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-75"
            referrerPolicy="no-referrer"
          />

          {/* Semi-transparent overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

          {/* Interactive Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-primary-container rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-[#ffe084] transition-all duration-300">
              <Play className="w-8 h-8 text-on-primary-fixed fill-current ml-1" />
            </div>
          </div>

          {/* Text details in video card */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 space-y-2">
            <span className="bg-secondary-container text-white px-2 py-0.5 font-headline text-[10px] font-bold uppercase rounded-sm inline-block tracking-wider">
              Analysis
            </span>
            <h2 className="font-headline text-lg md:text-2xl font-black text-on-surface tracking-tight leading-tight uppercase">
              HOW THE CHAMPIONS BROKE THE WALL
            </h2>
            <p className="font-sans text-xs md:text-sm text-on-surface-variant max-w-xl">
              Gary Lineker and Alan Shearer analyze the tactical masterclass that defined the final clash.
            </p>
          </div>
        </div>
      </div>

      {/* Top Stories Column (Span 4) */}
      <div className="col-span-12 lg:col-span-4 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-headline text-lg font-bold border-b border-outline-variant/20 pb-2.5 mb-4 text-on-surface flex justify-between items-center">
            <span>Top Stories</span>
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#ffd230] font-bold">Latest Feed</span>
          </h3>

          <div className="space-y-4.5">
            {regularStories.slice(0, visibleCount).map((story) => (
              <article 
                key={story.id} 
                onClick={() => onSelectStory(story)}
                className="flex gap-4 group cursor-pointer bg-surface-container/30 p-2 rounded-xl border border-transparent hover:border-outline-variant/30 hover:bg-surface-container/50 transition-all"
              >
                {/* Thumbnail */}
                <div className="w-20 h-20 md:w-22 md:h-22 flex-shrink-0 rounded-lg overflow-hidden border border-outline-variant/20 relative bg-black/40">
                  <img 
                    src={story.thumbnail} 
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-1 left-1 px-1 py-0.5 text-[8px] font-bold tracking-wider rounded-sm bg-black/70 text-on-surface-variant font-mono uppercase">
                    {story.category}
                  </span>
                </div>

                {/* Info and title */}
                <div className="flex flex-col justify-center">
                  <h4 className="font-sans font-bold text-xs md:text-sm text-on-surface group-hover:text-primary-container transition-colors line-clamp-2 leading-snug">
                    {story.title}
                  </h4>
                  <span className="text-[9px] uppercase text-on-surface-variant font-mono font-bold mt-1.5 block tracking-wider">
                    {story.time}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Show More Trigger */}
        {hasMore && (
          <button 
            onClick={handleShowMore}
            className="w-full py-3 border border-outline-variant/30 hover:border-outline text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all rounded-xl font-headline font-bold uppercase text-xs tracking-wider cursor-pointer mt-2"
          >
            Show More Stories
          </button>
        )}
      </div>

    </div>
  );
}
