import { useState } from 'react';
import { X, Award, ChevronRight, Activity, Users, List, BarChart2 } from 'lucide-react';
import { Match, MatchEvent } from '../types';

interface MatchCastDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  match: Match | null;
}

export default function MatchCastDrawer({ isOpen, onClose, match }: MatchCastDrawerProps) {
  if (!isOpen || !match) return null;

  const [activeSubTab, setActiveSubTab] = useState<'timeline' | 'stats' | 'lineups'>('stats');

  const getEventIcon = (type: MatchEvent['type']) => {
    switch (type) {
      case 'goal': return <span className="text-sm">⚽</span>;
      case 'card-yellow': return <span className="w-3.5 h-4 bg-[#ffd230] rounded-sm block shadow-sm border border-black/10"></span>;
      case 'card-red': return <span className="w-3.5 h-4 bg-error rounded-sm block shadow-sm border border-black/10"></span>;
      default: return <span className="text-sm">🔄</span>;
    }
  };

  const calculatePercentage = (valA: number, valB: number) => {
    const total = valA + valB;
    if (total === 0) return 50;
    return Math.round((valA / total) * 100);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-surface-container-low h-full shadow-2xl flex flex-col border-l border-outline-variant/30 overflow-hidden">
        
        {/* Close and Header */}
        <div className="px-6 py-5 bg-surface-container-high border-b border-outline-variant/20 flex justify-between items-center flex-shrink-0">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#ffd230] block mb-1">
              {match.group} • Match Cast
            </span>
            <h3 className="font-headline text-lg font-black text-on-surface">
              {match.teamA} vs {match.teamB}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-surface-container-highest rounded-full text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            title="Close match cast"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Score Board Panel */}
        <div className="p-6 bg-surface-container border-b border-outline-variant/20 text-center space-y-4 flex-shrink-0">
          <div className="flex justify-between items-center max-w-sm mx-auto">
            {/* Team A */}
            <div className="flex flex-col items-center gap-2 w-28">
              <div className="w-12 h-12 rounded-full bg-surface-container-highest border border-outline-variant/30 flex items-center justify-center text-xl shadow-md select-none">
                {match.teamACode === 'ARG' ? '🇦🇷' : match.teamACode === 'FRA' ? '🇫🇷' : match.teamACode === 'ESP' ? '🇪🇸' : match.teamACode === 'JPN' ? '🇯🇵' : match.teamACode === 'ENG' ? '🏴󠁧󠁢󠁥󠁮󠁧󠁿' : match.teamACode === 'USA' ? '🇺🇸' : match.teamACode === 'BRA' ? '🇧🇷' : match.teamACode === 'GER' ? '🇩🇪' : '🇵🇹'}
              </div>
              <span className="font-headline text-sm font-bold text-on-surface line-clamp-1">{match.teamA}</span>
            </div>

            {/* Score */}
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-4 text-3xl font-black font-headline text-on-surface">
                <span>{match.scoreA}</span>
                <span className="text-on-surface-variant/40">-</span>
                <span>{match.scoreB}</span>
              </div>
              {match.status === 'LIVE' ? (
                <span className="px-2 py-0.5 bg-error text-on-error text-[10px] font-bold rounded-sm live-pulse flex items-center gap-1 uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-white block"></span>
                  <span>{match.time} Live</span>
                </span>
              ) : (
                <span className="px-2 py-0.5 bg-surface-container-highest border border-outline-variant/30 text-on-surface-variant text-[10px] font-mono rounded-sm">
                  {match.status}
                </span>
              )}
            </div>

            {/* Team B */}
            <div className="flex flex-col items-center gap-2 w-28">
              <div className="w-12 h-12 rounded-full bg-surface-container-highest border border-outline-variant/30 flex items-center justify-center text-xl shadow-md select-none">
                {match.teamBCode === 'ARG' ? '🇦🇷' : match.teamBCode === 'FRA' ? '🇫🇷' : match.teamBCode === 'ESP' ? '🇪🇸' : match.teamBCode === 'JPN' ? '🇯🇵' : match.teamBCode === 'ENG' ? '🏴󠁧󠁢󠁥󠁮󠁧󠁿' : match.teamBCode === 'USA' ? '🇺🇸' : match.teamBCode === 'BRA' ? '🇧🇷' : match.teamBCode === 'GER' ? '🇩🇪' : '🇺🇾'}
              </div>
              <span className="font-headline text-sm font-bold text-on-surface line-clamp-1">{match.teamB}</span>
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-surface-container-high border-b border-outline-variant/10 flex-shrink-0">
          <button
            onClick={() => setActiveSubTab('stats')}
            className={`flex-1 py-3 text-xs font-headline uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer ${
              activeSubTab === 'stats' ? 'text-[#ffd230] border-b-2 border-[#ffd230] font-bold' : 'text-on-surface-variant'
            }`}
          >
            <BarChart2 className="w-4 h-4" />
            <span>Match Stats</span>
          </button>
          <button
            onClick={() => setActiveSubTab('timeline')}
            className={`flex-1 py-3 text-xs font-headline uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer ${
              activeSubTab === 'timeline' ? 'text-[#ffd230] border-b-2 border-[#ffd230] font-bold' : 'text-on-surface-variant'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Timeline</span>
          </button>
          <button
            onClick={() => setActiveSubTab('lineups')}
            className={`flex-1 py-3 text-xs font-headline uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer ${
              activeSubTab === 'lineups' ? 'text-[#ffd230] border-b-2 border-[#ffd230] font-bold' : 'text-on-surface-variant'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Lineups</span>
          </button>
        </div>

        {/* Drawer Body - Scrollable */}
        <div className="flex-grow overflow-y-auto p-6 custom-scrollbar">

          {/* TAB 1: STATS */}
          {activeSubTab === 'stats' && (
            <div className="space-y-6">
              {/* Possession Widget */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold font-sans text-on-surface">
                  <span>Possession</span>
                  <span>{match.stats.possession[0]}% - {match.stats.possession[1]}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-surface-container-highest flex overflow-hidden">
                  <div className="bg-primary-container h-full" style={{ width: `${match.stats.possession[0]}%` }}></div>
                  <div className="bg-secondary-container h-full" style={{ width: `${match.stats.possession[1]}%` }}></div>
                </div>
              </div>

              {/* Other Bar Stats */}
              {[
                { label: 'Total Shots', key: 'shots' as keyof typeof match.stats },
                { label: 'Shots on Target', key: 'shotsOnTarget' as keyof typeof match.stats },
                { label: 'Fouls Committed', key: 'fouls' as keyof typeof match.stats },
                { label: 'Total Passes', key: 'passes' as keyof typeof match.stats },
                { label: 'Yellow Cards', key: 'yellowCards' as keyof typeof match.stats },
              ].map((stat) => {
                const valA = match.stats[stat.key][0];
                const valB = match.stats[stat.key][1];
                const pct = calculatePercentage(valA, valB);
                return (
                  <div key={stat.label} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold text-on-surface-variant">
                      <span className="font-mono">{valA}</span>
                      <span className="font-sans text-[11px] uppercase tracking-wider">{stat.label}</span>
                      <span className="font-mono">{valB}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-surface-container-highest flex overflow-hidden">
                      <div className="bg-[#ffd230]/75 h-full" style={{ width: `${pct}%` }}></div>
                      <div className="bg-outline-variant h-full" style={{ width: `${100 - pct}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 2: TIMELINE */}
          {activeSubTab === 'timeline' && (
            <div className="relative border-l border-outline-variant/30 ml-4 pl-6 space-y-6 py-2">
              {match.events.length === 0 ? (
                <p className="text-xs text-on-surface-variant italic">No major events recorded yet.</p>
              ) : (
                match.events.map((event) => (
                  <div key={event.id} className="relative">
                    {/* Time indicator pill */}
                    <span className="absolute -left-[38px] top-0 w-6 h-6 rounded-full bg-surface-container-highest border border-outline-variant/40 flex items-center justify-center text-[10px] font-mono font-bold text-on-surface">
                      {event.minute}'
                    </span>

                    <div className="space-y-1 font-sans">
                      <div className="flex items-center gap-2">
                        {getEventIcon(event.type)}
                        <span className="font-bold text-xs text-on-surface">{event.player}</span>
                        <span className="text-[10px] uppercase px-1.5 py-0.5 bg-surface-container-high border border-outline-variant/20 rounded font-bold text-on-surface-variant">
                          {event.team === 'A' ? match.teamACode : match.teamBCode}
                        </span>
                      </div>
                      {event.detail && (
                        <p className="text-[11px] text-on-surface-variant pl-6 italic">{event.detail}</p>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 3: LINEUPS */}
          {activeSubTab === 'lineups' && (
            <div className="space-y-6">
              {/* Tactical Pitch Illustration */}
              <div className="relative w-full aspect-[4/3] rounded-2xl border border-emerald-800/40 bg-radial from-emerald-800 to-emerald-950 p-4 overflow-hidden flex flex-col justify-between select-none">
                {/* Yard lines */}
                <div className="absolute inset-x-0 top-1/2 h-0.5 bg-white/10"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border border-white/10"></div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-20 border-b border-x border-white/10"></div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-20 border-t border-x border-white/10"></div>

                {/* Team A Formation Block (Top Half) */}
                <div className="text-center z-10 space-y-1">
                  <p className="text-[9px] uppercase font-bold text-[#ffd230] tracking-wider">{match.teamA} (Starting XI)</p>
                  <div className="flex justify-around items-center pt-2">
                    {match.lineups.teamA.slice(8, 11).map((p) => (
                      <div key={p.name} className="flex flex-col items-center">
                        <div className="w-6 h-6 rounded-full bg-primary-container text-on-primary-fixed border border-black/20 flex items-center justify-center text-[10px] font-black font-mono">
                          {p.number}
                        </div>
                        <span className="text-[8px] text-white/90 font-semibold truncate max-w-[50px] mt-0.5">{p.name.split(' ').pop()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Team B Formation Block (Bottom Half) */}
                <div className="text-center z-10 space-y-1">
                  <div className="flex justify-around items-center pb-2">
                    {match.lineups.teamB.slice(8, 11).map((p) => (
                      <div key={p.name} className="flex flex-col items-center">
                        <div className="w-6 h-6 rounded-full bg-secondary-container text-white border border-black/20 flex items-center justify-center text-[10px] font-black font-mono">
                          {p.number}
                        </div>
                        <span className="text-[8px] text-white/90 font-semibold truncate max-w-[50px] mt-0.5">{p.name.split(' ').pop()}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[9px] uppercase font-bold text-secondary-color tracking-wider">{match.teamB} (Starting XI)</p>
                </div>
              </div>

              {/* Roster lists */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-[10px] uppercase font-bold text-[#ffd230] tracking-wider border-b border-outline-variant/20 pb-1 mb-2">
                    {match.teamA}
                  </h4>
                  <ul className="space-y-1.5">
                    {match.lineups.teamA.map((p) => (
                      <li key={p.name} className="flex items-center gap-2 text-xs">
                        <span className="font-mono font-bold text-on-surface-variant/60 w-4 text-right">{p.number}</span>
                        <span className="text-on-surface font-medium">{p.name}</span>
                        <span className="text-[9px] text-on-surface-variant ml-auto font-mono">{p.position}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[10px] uppercase font-bold text-secondary-color tracking-wider border-b border-outline-variant/20 pb-1 mb-2">
                    {match.teamB}
                  </h4>
                  <ul className="space-y-1.5">
                    {match.lineups.teamB.map((p) => (
                      <li key={p.name} className="flex items-center gap-2 text-xs">
                        <span className="font-mono font-bold text-on-surface-variant/60 w-4 text-right">{p.number}</span>
                        <span className="text-on-surface font-medium">{p.name}</span>
                        <span className="text-[9px] text-on-surface-variant ml-auto font-mono">{p.position}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
