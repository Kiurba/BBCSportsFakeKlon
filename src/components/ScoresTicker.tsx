import { Match } from '../types';
import { Play, Pause, RefreshCw } from 'lucide-react';

interface ScoresTickerProps {
  matches: Match[];
  onSelectMatch: (match: Match) => void;
  isSimulating: boolean;
  onToggleSimulation: () => void;
}

export default function ScoresTicker({ matches, onSelectMatch, isSimulating, onToggleSimulation }: ScoresTickerProps) {
  
  const getFlagEmoji = (code: string) => {
    switch (code) {
      case 'ARG': return '🇦🇷';
      case 'FRA': return '🇫🇷';
      case 'ESP': return '🇪🇸';
      case 'JPN': return '🇯🇵';
      case 'ENG': return '🏴󠁧󠁢󠁥󠁮󠁧󠁿';
      case 'USA': return '🇺🇸';
      case 'BRA': return '🇧🇷';
      case 'GER': return '🇩🇪';
      default: return '🇵🇹';
    }
  };

  return (
    <div className="mb-12 font-sans select-none">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <h3 className="font-headline text-sm font-bold uppercase text-on-surface-variant flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-error rounded-full live-pulse"></span>
            <span>Match Center</span>
          </h3>

          {/* Live Simulator Button */}
          <button
            onClick={onToggleSimulation}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all border cursor-pointer ${
              isSimulating 
                ? 'bg-[#ffd230]/10 border-[#ffd230] text-[#ffd230]' 
                : 'bg-surface-container-low border-outline-variant/30 text-on-surface-variant hover:border-outline-variant hover:text-on-surface'
            }`}
            title="Toggle Live Match Simulator"
          >
            {isSimulating ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{isSimulating ? 'Simulating Live...' : 'Simulate Live'}</span>
          </button>
        </div>

        <button 
          onClick={() => {
            const liveMatch = matches.find(m => m.status === 'LIVE');
            if (liveMatch) onSelectMatch(liveMatch);
          }}
          className="text-[#ffd230] font-sans font-bold text-xs uppercase hover:underline"
        >
          View All Matches
        </button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
        {matches.map((match) => {
          const isLive = match.status === 'LIVE';
          const isHt = match.status === 'HT';
          const isFt = match.status === 'FT';

          return (
            <div
              key={match.id}
              onClick={() => onSelectMatch(match)}
              className={`min-w-[290px] md:min-w-[320px] p-4.5 rounded-xl flex justify-between items-center hover:bg-surface-container-highest transition-all duration-200 border-l-4 cursor-pointer shadow-lg bg-surface-container ${
                isLive
                  ? 'border-[#ffd230] bg-surface-container-high'
                  : 'border-outline-variant/40'
              }`}
            >
              <div className="flex flex-col gap-2.5 flex-grow">
                {/* Team A Row */}
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-surface-container-highest flex items-center justify-center text-xs shadow-sm">
                    {getFlagEmoji(match.teamACode)}
                  </div>
                  <span className={`font-headline text-xs md:text-sm ${isLive ? 'font-bold' : 'font-semibold'}`}>
                    {match.teamA}
                  </span>
                  {!isFt && match.status !== 'UPCOMING' && (
                    <span className="ml-auto font-headline text-lg font-black text-on-surface">
                      {match.scoreA}
                    </span>
                  )}
                  {isFt && (
                    <span className="ml-auto font-headline text-lg font-black text-on-surface-variant">
                      {match.scoreA}
                    </span>
                  )}
                </div>

                {/* Team B Row */}
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-surface-container-highest flex items-center justify-center text-xs shadow-sm">
                    {getFlagEmoji(match.teamBCode)}
                  </div>
                  <span className={`font-headline text-xs md:text-sm ${isLive ? 'font-bold' : 'font-semibold'}`}>
                    {match.teamB}
                  </span>
                  {!isFt && match.status !== 'UPCOMING' && (
                    <span className="ml-auto font-headline text-lg font-black text-on-surface">
                      {match.scoreB}
                    </span>
                  )}
                  {isFt && (
                    <span className="ml-auto font-headline text-lg font-black text-on-surface-variant">
                      {match.scoreB}
                    </span>
                  )}
                </div>
              </div>

              {/* Status and Group Column */}
              <div className="border-l border-outline-variant/30 pl-4.5 ml-4.5 text-center min-w-[70px] flex flex-col justify-center">
                {isLive ? (
                  <div className="text-primary-container font-headline text-sm font-black animate-pulse flex flex-col items-center">
                    <span>{match.time}</span>
                    <span className="text-[8px] uppercase tracking-wider text-error font-bold mt-0.5">Live</span>
                  </div>
                ) : isHt ? (
                  <div className="text-on-surface-variant font-headline text-xs font-black">
                    HT
                  </div>
                ) : isFt ? (
                  <div className="text-on-surface-variant/60 font-headline text-xs font-black">
                    FT
                  </div>
                ) : (
                  <div className="text-on-surface-variant/40 font-headline text-[10px] font-bold uppercase tracking-wider">
                    {match.time}
                  </div>
                )}
                <div className="text-[9px] text-on-surface-variant/60 uppercase tracking-tight mt-1">
                  {match.group}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
