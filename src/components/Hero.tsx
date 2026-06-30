import { Play, FileText } from 'lucide-react';

interface HeroProps {
  onWatchHighlights: () => void;
  onReadReport: () => void;
}

export default function Hero({ onWatchHighlights, onReadReport }: HeroProps) {
  return (
    <section className="relative w-full min-h-[500px] md:h-[600px] mb-8 overflow-hidden rounded-2xl group border border-outline-variant/10 shadow-2xl">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-102"
        style={{ 
          backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCXqBYEKRjPR4SeZzuIn6AJQkAQGhEfisRkYNKNQV6KyH0ANMGiqBweIWBEk5W3bzXP-HN6dYKHjrhi4r7WwknGddM0Nw6_ZAfgibVJcWFLzJubXgXhOedWar6X-Rt9cFluy8GG9cgLCT0Pig7E5WFJb18BSBMh2BcPRemt_F1uHcGtrkA1y7jnDXIxHUSkHRYa6F4uRCFG2DIu_NZOzUzQembult30kJ__1SyTpyej2d7DHhdkSTBRBZZnsQpubiGSQKaxXFRBwqc')" 
        }}
        referrerPolicy="no-referrer"
      />
      
      {/* Dark vignette gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/30 to-black/40"></div>

      {/* Hero Content Bottom Left */}
      <div className="absolute bottom-0 left-0 p-6 md:p-12 max-w-4xl space-y-4">
        
        {/* Breaking News Pulsing Tag */}
        <div className="inline-flex items-center gap-2 bg-primary-container text-on-primary font-headline text-[10px] md:text-xs font-black uppercase px-3 py-1.5 rounded-sm select-none">
          <span className="w-2 h-2 bg-on-primary rounded-full live-pulse"></span>
          <span>Breaking News</span>
        </div>

        {/* Display Heading */}
        <h1 className="font-headline text-3xl sm:text-5xl md:text-6xl lg:text-7.5xl font-black text-on-surface leading-none drop-shadow-2xl uppercase tracking-tighter max-w-3xl">
          CHAMPIONS RISE: BRAZIL STUN GERMANY IN FINALS
        </h1>

        {/* Subtitle description */}
        <p className="font-sans text-sm sm:text-base md:text-lg text-on-surface-variant max-w-2xl leading-relaxed drop-shadow-md font-medium">
          A late wonder-goal from Vinícius Jr. secures a historic 2-1 victory at the Lusail Stadium, sending fans into a frenzy across the globe.
        </p>

        {/* Action Triggers */}
        <div className="flex flex-wrap gap-4 pt-4">
          <button 
            onClick={onWatchHighlights}
            className="bg-primary-container text-on-primary-fixed font-headline font-black text-xs md:text-sm px-6 py-3.5 rounded-lg uppercase tracking-wider hover:opacity-90 transition-all flex items-center gap-2 cursor-pointer shadow-lg"
          >
            <span>Watch Highlights</span>
            <Play className="w-4 h-4 fill-current ml-0.5" />
          </button>
          
          <button 
            onClick={onReadReport}
            className="border-2 border-primary-container text-primary-container hover:bg-primary-container/10 font-headline font-black text-xs md:text-sm px-6 py-3.5 rounded-lg uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>Match Report</span>
            <FileText className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
