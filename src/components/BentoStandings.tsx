import { useState } from 'react';
import { ChevronRight, Award } from 'lucide-react';
import { GroupData } from '../types';

interface BentoStandingsProps {
  groups: GroupData[];
  onOpenBracket: () => void;
}

export default function BentoStandings({ groups, onOpenBracket }: BentoStandingsProps) {
  const [selectedGroupName, setSelectedGroupName] = useState('Group A');

  const currentGroup = groups.find(g => g.groupName === selectedGroupName) || groups[0];

  return (
    <div className="col-span-12 md:col-span-6 lg:col-span-4 bg-surface-container-low rounded-2xl p-6 flex flex-col justify-between border border-outline-variant/20 shadow-xl h-full font-sans">
      
      {/* Top Header Row */}
      <div className="flex justify-between items-center mb-5 flex-shrink-0">
        <h3 className="font-headline text-lg font-black text-on-surface">Group Table</h3>
        
        {/* Custom Form Select */}
        <div className="relative">
          <select 
            value={selectedGroupName}
            onChange={(e) => setSelectedGroupName(e.target.value)}
            className="bg-surface-container-high text-[#ffd230] text-xs font-headline uppercase font-bold tracking-wider rounded-lg py-1.5 pl-3.5 pr-8 border border-outline-variant/30 focus:outline-none focus:border-primary-container appearance-none cursor-pointer"
          >
            {groups.map((g) => (
              <option key={g.groupName} value={g.groupName} className="bg-surface-container-high text-on-surface">
                {g.groupName}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2.5 text-[#ffd230]">
            <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
              <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Standings Table Content */}
      <div className="flex-grow overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse min-w-[280px]">
          <thead>
            <tr className="text-[10px] uppercase text-on-surface-variant font-bold border-b border-outline-variant/20 tracking-wider">
              <th className="pb-2.5 font-headline">Team</th>
              <th className="pb-2.5 text-center font-mono">P</th>
              <th className="pb-2.5 text-center font-mono">GD</th>
              <th className="pb-2.5 text-center font-mono">PTS</th>
            </tr>
          </thead>
          <tbody className="text-xs">
            {currentGroup.standings.map((team, idx) => {
              // Top 2 advance
              const advances = idx < 2;

              return (
                <tr 
                  key={team.teamName} 
                  className={`hover:bg-surface-container-highest transition-colors group ${
                    advances ? 'opacity-100' : 'opacity-65'
                  }`}
                >
                  <td className="py-3 flex items-center gap-2.5">
                    {/* Qualification indicator line */}
                    <span className={`w-1 h-3.5 rounded-sm block ${
                      advances ? 'bg-primary-container' : 'bg-outline-variant/40'
                    }`}></span>
                    <span className="font-bold text-on-surface">{team.teamName}</span>
                  </td>
                  <td className="py-3 text-center font-mono text-on-surface-variant">{team.played}</td>
                  <td className={`py-3 text-center font-mono ${
                    team.goalDiff > 0 ? 'text-emerald-500' : team.goalDiff < 0 ? 'text-error' : 'text-on-surface-variant'
                  }`}>
                    {team.goalDiff > 0 ? `+${team.goalDiff}` : team.goalDiff}
                  </td>
                  <td className="py-3 text-center font-mono font-black text-primary-container">
                    {team.points}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Bracket Trigger */}
      <button 
        onClick={onOpenBracket}
        className="mt-5 text-on-surface-variant font-headline text-xs font-bold uppercase hover:text-primary-container transition-colors flex items-center justify-center gap-1.5 cursor-pointer border border-outline-variant/20 hover:border-primary-container/30 py-2.5 rounded-xl w-full"
      >
        <Award className="w-4 h-4 text-[#ffd230]" />
        <span>Full Standings & Bracket</span>
        <ChevronRight className="w-3.5 h-3.5" />
      </button>

    </div>
  );
}
