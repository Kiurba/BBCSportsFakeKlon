import { X, Award, MapPin } from 'lucide-react';

interface BracketModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface BracketMatch {
  teamA: string;
  scoreA: number | string;
  flagA: string;
  teamB: string;
  scoreB: number | string;
  flagB: string;
  winner: 'A' | 'B' | null;
  sub?: string;
}

export default function BracketModal({ isOpen, onClose }: BracketModalProps) {
  if (!isOpen) return null;

  // Let's model a premium bracket structure
  const quarterFinals: BracketMatch[] = [
    { teamA: 'Croatia', scoreA: '1 (2)', flagA: '🇭🇷', teamB: 'Brazil', scoreB: '1 (4)', flagB: '🇧🇷', winner: 'B', sub: 'Penalties' },
    { teamA: 'Netherlands', scoreA: '2 (3)', flagA: '🇳🇱', teamB: 'Argentina', scoreB: '2 (4)', flagB: '🇦🇷', winner: 'B', sub: 'Penalties' },
    { teamA: 'Morocco', scoreA: 1, flagA: '🇲🇦', teamB: 'Portugal', scoreB: 0, flagB: '🇵🇹', winner: 'A' },
    { teamA: 'England', scoreA: 1, flagA: '🦁', teamB: 'France', scoreB: 2, flagB: '🇫🇷', winner: 'B' }
  ];

  const semiFinals: BracketMatch[] = [
    { teamA: 'Argentina', scoreA: 3, flagA: '🇦🇷', teamB: 'Croatia', scoreB: 0, flagB: '🇭🇷', winner: 'A' },
    { teamA: 'France', scoreA: 2, flagA: '🇫🇷', teamB: 'Morocco', scoreB: 0, flagB: '🇲🇦', winner: 'A' }
  ];

  const final: BracketMatch = {
    teamA: 'Brazil',
    scoreA: 2,
    flagA: '🇧🇷',
    teamB: 'Germany',
    scoreB: 1,
    flagB: '🇩🇪',
    winner: 'A',
    sub: 'Champions!'
  };

  const renderMatchCard = (match: BracketMatch) => {
    return (
      <div className="p-3 bg-surface-container rounded-xl border border-outline-variant/30 text-xs space-y-2 shadow-lg min-w-[200px]">
        {match.sub && (
          <div className="text-[9px] uppercase font-bold text-primary-container tracking-wider flex justify-between items-center">
            <span>{match.sub}</span>
            <Award className="w-3 h-3" />
          </div>
        )}
        <div className="space-y-1.5 font-sans">
          {/* Team A */}
          <div className={`flex justify-between items-center ${match.winner === 'A' ? 'font-bold text-on-surface' : 'text-on-surface-variant'}`}>
            <div className="flex items-center gap-2">
              <span className="text-sm select-none">{match.flagA}</span>
              <span className="line-clamp-1">{match.teamA}</span>
            </div>
            <span className="font-mono">{match.scoreA}</span>
          </div>

          {/* Team B */}
          <div className={`flex justify-between items-center ${match.winner === 'B' ? 'font-bold text-on-surface' : 'text-on-surface-variant'}`}>
            <div className="flex items-center gap-2">
              <span className="text-sm select-none">{match.flagB}</span>
              <span className="line-clamp-1">{match.teamB}</span>
            </div>
            <span className="font-mono">{match.scoreB}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-5xl bg-surface-container-low rounded-2xl overflow-hidden border border-outline-variant/30 shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 bg-surface-container-high border-b border-outline-variant/20">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-primary-container" />
            <h3 className="font-headline text-lg font-bold text-on-surface">Tournament Bracket Cast</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-surface-container-highest rounded-full text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            title="Close bracket reader"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Stage */}
        <div className="flex-grow overflow-x-auto overflow-y-auto p-8 custom-scrollbar">
          <div className="min-w-[850px] flex justify-between items-center gap-6 relative py-12">
            
            {/* Round 1: Quarterfinals */}
            <div className="flex flex-col gap-12">
              <h4 className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider text-center border-b border-outline-variant/20 pb-1">
                Quarter Finals
              </h4>
              <div className="space-y-6 flex flex-col justify-around">
                {renderMatchCard(quarterFinals[0])}
                {renderMatchCard(quarterFinals[1])}
              </div>
            </div>

            {/* Connecting line group 1 */}
            <div className="flex-grow h-0.5 bg-outline-variant/30 max-w-[40px] hidden md:block"></div>

            {/* Round 2: Semifinals */}
            <div className="flex flex-col gap-12">
              <h4 className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider text-center border-b border-outline-variant/20 pb-1">
                Semi Finals
              </h4>
              <div className="space-y-16 flex flex-col justify-around py-4">
                {renderMatchCard(semiFinals[0])}
                {renderMatchCard(semiFinals[1])}
              </div>
            </div>

            {/* Connecting line group 2 */}
            <div className="flex-grow h-0.5 bg-outline-variant/30 max-w-[40px] hidden md:block"></div>

            {/* Champion Stage Final */}
            <div className="flex flex-col gap-8 items-center justify-center">
              <h4 className="text-[10px] uppercase font-bold text-[#ffd230] tracking-wider text-center border-b border-[#ffd230]/20 pb-1 w-full">
                Grand Final
              </h4>
              
              <div className="relative p-1 rounded-2xl bg-gradient-to-br from-primary-container to-secondary-container">
                <div className="bg-surface-container-high rounded-xl p-5 text-center min-w-[240px] space-y-4 shadow-2xl">
                  <div className="flex justify-center">
                    <span className="text-4xl animate-bounce">🏆</span>
                  </div>
                  
                  <div className="space-y-2">
                    <span className="px-2 py-0.5 text-[9px] uppercase font-bold text-on-primary bg-primary-container rounded-sm">
                      Champions of the World
                    </span>
                    <h2 className="font-headline text-2xl font-black text-on-surface tracking-wide">
                      BRAZIL
                    </h2>
                  </div>

                  <div className="border-t border-outline-variant/20 pt-3 text-xs space-y-1">
                    <p className="font-semibold text-on-surface flex justify-center items-center gap-1">
                      <span>🇧🇷 Brazil</span>
                      <span className="text-primary-container font-mono">2 - 1</span>
                      <span>Germany 🇩🇪</span>
                    </p>
                    <p className="text-[10px] text-on-surface-variant flex items-center justify-center gap-1.5 mt-2">
                      <MapPin className="w-3 h-3 text-[#ffd230]" />
                      <span>Lusail Stadium, Qatar</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Connecting line group 3 */}
            <div className="flex-grow h-0.5 bg-outline-variant/30 max-w-[40px] hidden md:block"></div>

            {/* Right side: Quarterfinals matches 3 & 4 */}
            <div className="flex flex-col gap-12">
              <h4 className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider text-center border-b border-outline-variant/20 pb-1">
                Quarter Finals
              </h4>
              <div className="space-y-6 flex flex-col justify-around">
                {renderMatchCard(quarterFinals[2])}
                {renderMatchCard(quarterFinals[3])}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
