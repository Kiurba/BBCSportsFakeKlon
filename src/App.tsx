import { useState, useEffect } from 'react';
import { initialMatches, initialStories, groupsData, initialPollOptions, initialFanComments } from './data';
import { Match, Story, Comment, MatchEvent } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import ScoresTicker from './components/ScoresTicker';
import BentoStories from './components/BentoStories';
import BentoStandings from './components/BentoStandings';
import BentoFanZone from './components/BentoFanZone';
import VideoPlayerModal from './components/VideoPlayerModal';
import NewsModal from './components/NewsModal';
import BracketModal from './components/BracketModal';
import MatchCastDrawer from './components/MatchCastDrawer';
import Footer from './components/Footer';
import { Trophy, Calendar, Sparkles, AlertCircle, ArrowRight, Video, Flame, SearchX, Play } from 'lucide-react';

export default function App() {
  // Global states
  const [matches, setMatches] = useState<Match[]>(initialMatches);
  const [stories, setStories] = useState<Story[]>(initialStories);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Scores');
  const [isSimulating, setIsSimulating] = useState(false);
  const [notifications, setNotifications] = useState<string[]>([]);
  const [activeToast, setActiveToast] = useState<{ message: string; team: string } | null>(null);

  // Modal / Drawer visibility
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [isBracketOpen, setIsBracketOpen] = useState(false);
  const [videoModal, setVideoModal] = useState<{
    isOpen: boolean;
    title: string;
    category: string;
    thumbnail: string;
  }>({
    isOpen: false,
    title: '',
    category: '',
    thumbnail: ''
  });

  // News filters
  const [selectedNewsCategory, setSelectedNewsCategory] = useState<'ALL' | 'NEWS' | 'ANALYSIS' | 'PREDICTION'>('ALL');

  // Background Simulator Engine
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isSimulating) {
      timer = setInterval(() => {
        setMatches((prevMatches) => {
          return prevMatches.map((match) => {
            if (match.status !== 'LIVE') return match;

            // Increment time minutes
            let currentMin = parseInt(match.time);
            if (isNaN(currentMin)) {
              currentMin = 74; // Fallback
            }

            const nextMin = currentMin + 1;
            let updatedTime = `${nextMin}'`;
            let updatedStatus = match.status;
            let scoreA = match.scoreA;
            let scoreB = match.scoreB;
            const events = [...match.events];
            const stats = { ...match.stats };

            // When match reaches 90', change status to FT
            if (nextMin >= 90) {
              updatedTime = 'FT';
              updatedStatus = 'FT';
              // Push notification about full time
              const notifMsg = `FULL TIME: ${match.teamA} ${scoreA} - ${scoreB} ${match.teamB}. What an absolute thriller!`;
              setNotifications(prev => [notifMsg, ...prev]);
              setActiveToast({ message: `Full Time whistle blown! ${match.teamA} ${scoreA}-${scoreB} ${match.teamB}`, team: 'FT' });
            } else {
              // Simulating random goal or yellow card
              const rand = Math.random();
              
              if (rand < 0.15) {
                // Goal event (15% chance per simulation tick)
                const scoreForTeamA = Math.random() > 0.45;
                let goalScorer = '';

                if (scoreForTeamA) {
                  scoreA += 1;
                  stats.shots[0] += 1;
                  stats.shotsOnTarget[0] += 1;
                  // Select a random forward or midfielder
                  const teamAPlayers = match.lineups.teamA.filter(p => p.position === 'FWD' || p.position === 'MID');
                  goalScorer = teamAPlayers[Math.floor(Math.random() * teamAPlayers.length)]?.name || 'Lionel Messi';
                  
                  const newEvent: MatchEvent = {
                    id: `ev-${Date.now()}`,
                    type: 'goal',
                    minute: nextMin,
                    player: goalScorer,
                    team: 'A',
                    detail: 'Stunning strike from edge of box'
                  };
                  events.push(newEvent);
                  
                  const msg = `GOAL! ${match.teamA} ${scoreA} - ${scoreB} ${match.teamB}. ${goalScorer} scores in the ${nextMin}' minute!`;
                  setNotifications(prev => [msg, ...prev]);
                  setActiveToast({ message: `GOAL for ${match.teamA}! ${goalScorer} (${nextMin}')`, team: match.teamACode });
                } else {
                  scoreB += 1;
                  stats.shots[1] += 1;
                  stats.shotsOnTarget[1] += 1;
                  const teamBPlayers = match.lineups.teamB.filter(p => p.position === 'FWD' || p.position === 'MID');
                  goalScorer = teamBPlayers[Math.floor(Math.random() * teamBPlayers.length)]?.name || 'Kylian Mbappé';

                  const newEvent: MatchEvent = {
                    id: `ev-${Date.now()}`,
                    type: 'goal',
                    minute: nextMin,
                    player: goalScorer,
                    team: 'B',
                    detail: 'Sublime chip over the goalkeeper'
                  };
                  events.push(newEvent);

                  const msg = `GOAL! ${match.teamA} ${scoreA} - ${scoreB} ${match.teamB}. ${goalScorer} scores in the ${nextMin}' minute!`;
                  setNotifications(prev => [msg, ...prev]);
                  setActiveToast({ message: `GOAL for ${match.teamB}! ${goalScorer} (${nextMin}')`, team: match.teamBCode });
                }
              } else if (rand < 0.28) {
                // Yellow card event
                const cardForTeamA = Math.random() > 0.5;
                let player = '';

                if (cardForTeamA) {
                  stats.yellowCards[0] += 1;
                  const teamAPlayers = match.lineups.teamA.filter(p => p.position === 'DEF' || p.position === 'MID');
                  player = teamAPlayers[Math.floor(Math.random() * teamAPlayers.length)]?.name || 'Rodrigo De Paul';
                  
                  const newEvent: MatchEvent = {
                    id: `ev-${Date.now()}`,
                    type: 'card-yellow',
                    minute: nextMin,
                    player,
                    team: 'A'
                  };
                  events.push(newEvent);
                } else {
                  stats.yellowCards[1] += 1;
                  const teamBPlayers = match.lineups.teamB.filter(p => p.position === 'DEF' || p.position === 'MID');
                  player = teamBPlayers[Math.floor(Math.random() * teamBPlayers.length)]?.name || 'Theo Hernández';
                  
                  const newEvent: MatchEvent = {
                    id: `ev-${Date.now()}`,
                    type: 'card-yellow',
                    minute: nextMin,
                    player,
                    team: 'B'
                  };
                  events.push(newEvent);
                }
              }
            }

            const updatedMatch: Match = {
              ...match,
              scoreA,
              scoreB,
              time: updatedTime,
              status: updatedStatus,
              events,
              stats
            };

            // If this match is currently focused in the drawer, keep it in sync!
            if (selectedMatch && selectedMatch.id === match.id) {
              setSelectedMatch(updatedMatch);
            }

            return updatedMatch;
          });
        });
      }, 8000); // Trigger timeline tick every 8s
    }

    return () => clearInterval(timer);
  }, [isSimulating, selectedMatch]);

  // Handle toast timeout
  useEffect(() => {
    if (activeToast) {
      const t = setTimeout(() => {
        setActiveToast(null);
      }, 5000);
      return () => clearTimeout(t);
    }
  }, [activeToast]);

  // Clean search criteria
  const handleSearch = (query: string) => {
    setSearchQuery(query.toLowerCase());
  };

  // Filter content
  const filteredMatches = matches.filter(m => 
    m.teamA.toLowerCase().includes(searchQuery) ||
    m.teamB.toLowerCase().includes(searchQuery) ||
    m.group.toLowerCase().includes(searchQuery)
  );

  const filteredStories = stories.filter(s => 
    s.title.toLowerCase().includes(searchQuery) ||
    s.summary.toLowerCase().includes(searchQuery) ||
    s.content.toLowerCase().includes(searchQuery)
  );

  // Launch Video Modal helpers
  const playVideo = (title: string, category: string, thumbnail: string) => {
    setVideoModal({
      isOpen: true,
      title,
      category,
      thumbnail
    });
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  // Main UI Tab Router Renderers
  const renderTabContent = () => {
    if (searchQuery !== '') {
      // Search Results Page
      return (
        <div className="space-y-8 font-sans animate-fade-in">
          <div>
            <h2 className="font-headline text-xl font-bold mb-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#ffd230] rounded-sm"></span>
              <span>Search Results for "{searchQuery}"</span>
            </h2>
            <p className="text-on-surface-variant text-xs">
              Found {filteredMatches.length} matching fixtures and {filteredStories.length} articles.
            </p>
          </div>

          {filteredMatches.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-headline text-sm font-bold uppercase text-on-surface-variant tracking-wider">
                Matching Fixtures
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredMatches.map(m => (
                  <div 
                    key={m.id}
                    onClick={() => setSelectedMatch(m)}
                    className="p-4 bg-surface-container rounded-xl border border-outline-variant/30 hover:bg-surface-container-high transition-all cursor-pointer flex justify-between items-center"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-on-surface">{m.teamA} vs {m.teamB}</p>
                      <p className="text-[10px] text-on-surface-variant font-mono">{m.group} • {m.status}</p>
                    </div>
                    <span className="text-primary-container font-headline font-black text-sm">
                      {m.scoreA} - {m.scoreB}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {filteredStories.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-headline text-sm font-bold uppercase text-on-surface-variant tracking-wider">
                Matching Stories & Coverage
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredStories.map(story => (
                  <div 
                    key={story.id}
                    onClick={() => setSelectedStory(story)}
                    className="p-4 bg-surface-container rounded-xl border border-outline-variant/30 hover:bg-surface-container-high transition-all cursor-pointer flex gap-4"
                  >
                    <img 
                      src={story.thumbnail} 
                      alt={story.title} 
                      className="w-16 h-16 object-cover rounded-lg"
                      referrerPolicy="no-referrer"
                    />
                    <div className="space-y-1 justify-center flex flex-col">
                      <h4 className="font-sans font-bold text-xs text-on-surface hover:text-primary-container line-clamp-1">{story.title}</h4>
                      <p className="text-[10px] text-on-surface-variant line-clamp-1">{story.summary}</p>
                      <span className="text-[8px] uppercase tracking-wider font-mono text-[#ffd230] font-bold">{story.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {filteredMatches.length === 0 && filteredStories.length === 0 && (
            <div className="py-16 text-center space-y-4">
              <SearchX className="w-12 h-12 text-on-surface-variant/40 mx-auto" />
              <p className="text-on-surface-variant text-sm">No match fixtures or stories matched your query.</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="text-xs text-[#ffd230] underline uppercase font-bold tracking-wider"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      );
    }

    switch (activeTab) {
      case 'Schedule':
        return (
          <div className="space-y-8 font-sans animate-fade-in">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-headline text-2xl font-black text-on-surface uppercase tracking-tight flex items-center gap-2">
                  <Calendar className="w-6 h-6 text-[#ffd230]" />
                  <span>Tournament Schedule & Stage</span>
                </h2>
                <p className="text-on-surface-variant text-xs mt-1">Full listing of World Cup matchups, timings, and knockout maps.</p>
              </div>
              <button 
                onClick={() => setIsBracketOpen(true)}
                className="px-4 py-2 bg-[#ffd230] text-[#0a0a0a] rounded-lg font-headline font-bold uppercase text-xs hover:opacity-90 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Trophy className="w-4 h-4" />
                <span>View Stage Bracket</span>
              </button>
            </div>

            <div className="space-y-6">
              {[
                { date: 'Friday, June 26 - Group Stage Round 3', list: matches.filter(m => m.group !== 'Final' && m.status === 'FT') },
                { date: 'Saturday, June 27 - Live Match Center', list: matches.filter(m => m.status === 'LIVE' || m.status === 'HT') },
                { date: 'Sunday, June 28 - Upcoming Fixtures', list: matches.filter(m => m.status === 'UPCOMING') },
                { date: 'Championship Showcase - Grand Final', list: matches.filter(m => m.group === 'Final') }
              ].map((section) => (
                <div key={section.date} className="p-5 bg-surface-container rounded-2xl border border-outline-variant/20 space-y-3.5 shadow-lg">
                  <h3 className="font-headline text-xs font-bold uppercase tracking-wider text-on-surface-variant border-b border-outline-variant/10 pb-2 flex justify-between items-center">
                    <span>{section.date}</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  </h3>
                  
                  {section.list.length === 0 ? (
                    <p className="text-xs text-on-surface-variant italic py-2">No matches scheduled for this segment.</p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {section.list.map((m) => (
                        <div 
                          key={m.id}
                          onClick={() => setSelectedMatch(m)}
                          className="p-3 bg-surface-container-high/60 rounded-xl border border-outline-variant/15 hover:bg-surface-container-high transition-all cursor-pointer flex justify-between items-center"
                        >
                          <div className="space-y-1">
                            <p className="text-xs font-bold text-on-surface">{m.teamA} vs {m.teamB}</p>
                            <p className="text-[10px] text-on-surface-variant font-mono">{m.group} • Status: {m.status}</p>
                          </div>
                          <div className="text-right">
                            <span className="font-headline font-black text-sm text-primary-container bg-surface-container-highest px-3 py-1 rounded">
                              {m.status === 'UPCOMING' ? m.time : `${m.scoreA} - ${m.scoreB}`}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'News':
        return (
          <div className="space-y-8 font-sans animate-fade-in">
            <div>
              <h2 className="font-headline text-2xl font-black text-on-surface uppercase tracking-tight flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-[#ffd230]" />
                <span>Football Journalism Feed</span>
              </h2>
              <p className="text-on-surface-variant text-xs mt-1">Real-time coverage, statistical breakdowns, and expert tactical reviews.</p>
            </div>

            {/* News Subtab Categories Filter */}
            <div className="flex flex-wrap gap-2.5">
              {(['ALL', 'NEWS', 'ANALYSIS', 'PREDICTION'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedNewsCategory(cat)}
                  className={`px-4 py-1.5 text-xs font-headline font-bold uppercase tracking-wider rounded-full transition-all border cursor-pointer ${
                    selectedNewsCategory === cat
                      ? 'bg-primary-container text-on-primary-fixed border-primary-container'
                      : 'bg-surface-container border-outline-variant/25 text-on-surface-variant hover:border-outline'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stories
                .filter((s) => selectedNewsCategory === 'ALL' || s.category === selectedNewsCategory)
                .map((story) => (
                  <article
                    key={story.id}
                    onClick={() => setSelectedStory(story)}
                    className="bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/20 hover:border-[#ffd230]/40 transition-all cursor-pointer shadow-lg flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-44 w-full bg-black/20">
                        <img 
                          src={story.thumbnail} 
                          alt={story.title} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-3 left-3 px-2 py-0.5 text-[9px] uppercase font-bold tracking-wider rounded bg-black/80 text-on-surface">
                          {story.category}
                        </span>
                      </div>
                      <div className="p-5 space-y-2">
                        <span className="text-[10px] font-mono font-bold text-on-surface-variant uppercase">{story.time}</span>
                        <h3 className="font-headline text-base font-black text-on-surface hover:text-primary-container transition-colors line-clamp-2 leading-tight uppercase">
                          {story.title}
                        </h3>
                        <p className="text-on-surface-variant text-xs line-clamp-3 leading-relaxed">
                          {story.summary}
                        </p>
                      </div>
                    </div>
                    <div className="p-5 pt-0">
                      <span className="text-xs text-[#ffd230] font-headline uppercase font-bold flex items-center gap-1">
                        <span>Read full coverage</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </article>
                ))}
            </div>
          </div>
        );

      case 'Video':
        return (
          <div className="space-y-8 font-sans animate-fade-in">
            <div>
              <h2 className="font-headline text-2xl font-black text-on-surface uppercase tracking-tight flex items-center gap-2">
                <Video className="w-6 h-6 text-[#ffd230]" />
                <span>Video Casts & Highlights</span>
              </h2>
              <p className="text-on-surface-variant text-xs mt-1">Immersive match playbacks, press conferences, and pitch-side records.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  id: 'v1',
                  title: 'How the Champions Broke the Wall (Tactical Review)',
                  category: 'ANALYSIS',
                  time: '18 min clip',
                  thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcQj0vkfZSKXkC4T3feU4K7a4KNwHrsJTrez9KYGPDPpc1hKzsAk7OH0XkLw0OgEwzM-_BQOT7kSd9wNocAFlWnbi69zKLi4onwVVmb9PBmseazF_0trK-S6694sIDgFcC1Nbb5_Ka7s9JiKsKhh-A2fYoNtM9DxHq7dEagYcAxOanrsFAfhH7WfRgJQ6QU4aH4S9Q4ftuAIpAciAa2-3teE1l0JLZSMmnyJlDw2jbjW3FJRsUIlVzGyYVGkT7tSgJo07W0-yLVaY'
                },
                {
                  id: 'v2',
                  title: 'Brazil 2-1 Germany: Grand Final Match Highlights',
                  category: 'BREAKING',
                  time: '12 min replay',
                  thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXqBYEKRjPR4SeZzuIn6AJQkAQGhEfisRkYNKNQV6KyH0ANMGiqBweIWBEk5W3bzXP-HN6dYKHjrhi4r7WwknGddM0Nw6_ZAfgibVJcWFLzJubXgXhOedWar6X-Rt9cFluy8GG9cgLCT0Pig7E5WFJb18BSBMh2BcPRemt_F1uHcGtrkA1y7jnDXIxHUSkHRYa6F4uRCFG2DIu_NZOzUzQembult30kJ__1SyTpyej2d7DHhdkSTBRBZZnsQpubiGSQKaxXFRBwqc'
                },
                {
                  id: 'v3',
                  title: "Dibu Martinez Post-Match Emotional Interview",
                  category: 'INTERVIEW',
                  time: '5 min clip',
                  thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjf2mgK7wYIqYZo22eoE_XDv579BkEOH5nD0mRLhyBb2trATP_PNPG8HWFlvhiDs3RmLS1TVzavwD6mdaYsCzIU3y0SQfUzkYzbAm8Mm2PEYYMSiNHijxhooeF8bxuN3wW-QNPBL2pakrr6336n9ar8nW59SckVlKzrLgbB-kLRk7gSFoPGGlVtzSgu9sHv9L9X62UrT4O3-uW6LExg_-gauk9V2sE4VRiadRMSfxqhGOr7QLY21kYRWXVV4ipFBnJZH1lgnfalMw'
                },
                {
                  id: 'v4',
                  title: "Doha Fan Fest Carnival Celebrations Coverage",
                  category: 'COVERAGE',
                  time: '8 min replay',
                  thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSWvldwG1RS7EEHXlpnEcNrTqqTDyTKeqvHCJWr1hoN-nzsJEEcWB_plRiGg6WLXBUP5nOoXnOk00aWZ39YVIo5S-DLIedszgXxmav0SdoD79NtLLG_brzdYu6-Apk73RXxn26z3uPV__hbvLzFur4Ylo93YxhjuXdWFMMgrzB4pR1mbPuYyy5GNQeY8xicb_OZ7OqLmCbjj-2WWa2mBAo7KxkYcOrxrun5eNzwe52o2OCGjDy86syxL5zqhHYhwrAXi06O18z3Kc'
                }
              ].map((v) => (
                <div
                  key={v.id}
                  onClick={() => playVideo(v.title, v.category, v.thumbnail)}
                  className="bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/20 hover:border-[#ffd230]/40 transition-all cursor-pointer relative group shadow-lg"
                >
                  <div className="aspect-video w-full relative">
                    <img 
                      src={v.thumbnail} 
                      alt={v.title} 
                      className="w-full h-full object-cover opacity-75 group-hover:scale-102 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-all">
                      <div className="p-4 bg-primary-container text-on-primary rounded-full shadow-2xl group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </div>
                    </div>
                    <span className="absolute bottom-3 right-3 px-2 py-1 bg-black/85 text-[10px] font-mono text-on-surface rounded-md">
                      {v.time}
                    </span>
                  </div>
                  <div className="p-4 bg-surface-container-high/85 border-t border-outline-variant/10">
                    <span className="text-[9px] uppercase font-bold tracking-widest text-[#ffd230]">{v.category}</span>
                    <h3 className="font-headline text-sm font-bold text-on-surface group-hover:text-primary-container line-clamp-1 mt-0.5">{v.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'Teams':
        return (
          <div className="space-y-8 font-sans animate-fade-in">
            <div>
              <h2 className="font-headline text-2xl font-black text-on-surface uppercase tracking-tight flex items-center gap-2">
                <Flame className="w-6 h-6 text-[#ffd230]" />
                <span>Competing Squad Rosters</span>
              </h2>
              <p className="text-on-surface-variant text-xs mt-1">Interactive squad directory. Select a country to view active team players.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                { name: 'Argentina', code: 'ARG', flag: '🇦🇷', group: 'Group C', rating: '⭐️⭐️⭐️⭐️⭐️' },
                { name: 'France', code: 'FRA', flag: '🇫🇷', group: 'Group D', rating: '⭐️⭐️⭐️⭐️⭐️' },
                { name: 'Brazil', code: 'BRA', flag: '🇧🇷', group: 'Finalists', rating: '⭐️⭐️⭐️⭐️⭐️' },
                { name: 'Germany', code: 'GER', flag: '🇩🇪', group: 'Finalists', rating: '⭐️⭐️⭐️⭐️⭐️' },
                { name: 'England', code: 'ENG', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', group: 'Group B', rating: '⭐️⭐️⭐️⭐️⭐️' },
                { name: 'USA', code: 'USA', flag: '🇺🇸', group: 'Group B', rating: '⭐️⭐️⭐️⭐️' },
                { name: 'Spain', code: 'ESP', flag: '🇪🇸', group: 'Group E', rating: '⭐️⭐️⭐️⭐️' },
                { name: 'Japan', code: 'JPN', flag: '🇯🇵', group: 'Group E', rating: '⭐️⭐️⭐️⭐️' },
                { name: 'Portugal', code: 'POR', flag: '🇵🇹', group: 'Group H', rating: '⭐️⭐️⭐️⭐️' },
                { name: 'Uruguay', code: 'URU', flag: '🇺🇾', group: 'Group H', rating: '⭐️⭐️⭐️⭐️' },
              ].map((team) => (
                <div
                  key={team.code}
                  onClick={() => {
                    const matchObj = matches.find(m => m.teamACode === team.code || m.teamBCode === team.code);
                    if (matchObj) {
                      setSelectedMatch(matchObj);
                    } else {
                      alert(`Simulation details: Squad listing for ${team.name} can be triggered via Match Casts.`);
                    }
                  }}
                  className="p-5 bg-surface-container rounded-2xl border border-outline-variant/20 hover:border-primary-container/40 hover:bg-surface-container-high transition-all text-center cursor-pointer space-y-3 shadow-md"
                >
                  <span className="text-4xl select-none block">{team.flag}</span>
                  <div>
                    <h3 className="font-headline text-sm font-bold text-on-surface truncate">{team.name}</h3>
                    <p className="text-[10px] text-on-surface-variant font-mono uppercase tracking-wide mt-0.5">{team.group}</p>
                  </div>
                  <div className="text-[8px] opacity-75">{team.rating}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'Groups':
        return (
          <div className="space-y-8 font-sans animate-fade-in">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div>
                <h2 className="font-headline text-2xl font-black text-on-surface uppercase tracking-tight flex items-center gap-2">
                  <Trophy className="w-6 h-6 text-[#ffd230]" />
                  <span>World Cup Group Standings Overview</span>
                </h2>
                <p className="text-on-surface-variant text-xs mt-1">Live point tables across all qualifying blocks in the group stage.</p>
              </div>
              <button 
                onClick={() => setIsBracketOpen(true)}
                className="px-4 py-2 bg-surface-container-high hover:bg-surface-container-highest border border-outline-variant/35 rounded-lg font-headline font-bold uppercase text-xs transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>View Full Bracket</span>
                <ArrowRight className="w-4 h-4 text-[#ffd230]" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {groupsData.map((group) => (
                <div key={group.groupName} className="p-5 bg-surface-container rounded-2xl border border-outline-variant/20 space-y-3 shadow-lg">
                  <h3 className="font-headline text-sm font-bold uppercase text-[#ffd230] border-b border-outline-variant/15 pb-2">
                    {group.groupName}
                  </h3>
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-[9px] uppercase text-on-surface-variant font-bold border-b border-outline-variant/10 tracking-widest">
                        <th className="pb-1.5 font-headline">Team</th>
                        <th className="pb-1.5 text-center font-mono">P</th>
                        <th className="pb-1.5 text-center font-mono">GD</th>
                        <th className="pb-1.5 text-center font-mono">PTS</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs">
                      {group.standings.map((team, tIdx) => (
                        <tr key={team.teamName} className={tIdx < 2 ? 'opacity-100 font-medium' : 'opacity-65'}>
                          <td className="py-2.5 flex items-center gap-2">
                            <span className={`w-1 h-3 rounded-sm ${tIdx < 2 ? 'bg-primary-container' : 'bg-outline-variant/40'}`}></span>
                            <span className="truncate max-w-[100px]">{team.teamName}</span>
                          </td>
                          <td className="py-2.5 text-center font-mono text-on-surface-variant">{team.played}</td>
                          <td className="py-2.5 text-center font-mono text-on-surface-variant">{team.goalDiff}</td>
                          <td className="py-2.5 text-center font-mono font-bold text-[#ffd230]">{team.points}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        // Default Scores Hub Landing (Home Page)
        return (
          <div className="space-y-8 animate-fade-in">
            {/* Hero Banner */}
            <Hero 
              onWatchHighlights={() => playVideo('Brazil 2-1 Germany: Grand Final Replay highlights', 'BREAKING', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXqBYEKRjPR4SeZzuIn6AJQkAQGhEfisRkYNKNQV6KyH0ANMGiqBweIWBEk5W3bzXP-HN6dYKHjrhi4r7WwknGddM0Nw6_ZAfgibVJcWFLzJubXgXhOedWar6X-Rt9cFluy8GG9cgLCT0Pig7E5WFJb18BSBMh2BcPRemt_F1uHcGtrkA1y7jnDXIxHUSkHRYa6F4uRCFG2DIu_NZOzUzQembult30kJ__1SyTpyej2d7DHhdkSTBRBZZnsQpubiGSQKaxXFRBwqc')}
              onReadReport={() => {
                const bstory = stories.find(s => s.id === 's-breaking') || stories[0];
                setSelectedStory(bstory);
              }}
            />

            {/* Live Scores Ticker matches widget */}
            <ScoresTicker 
              matches={matches} 
              onSelectMatch={setSelectedMatch}
              isSimulating={isSimulating}
              onToggleSimulation={() => {
                setIsSimulating(!isSimulating);
                if (!isSimulating) {
                  // Simulate first alert
                  setNotifications(prev => ["Match Simulation Engine started. Expect real-time clock increments and goal updates!", ...prev]);
                  setActiveToast({ message: "Match Simulation active!", team: "SIM" });
                }
              }}
            />

            {/* Content Bento Grid */}
            <BentoStories 
              stories={stories}
              onSelectStory={setSelectedStory}
              onPlayAnalysis={() => {
                const analysisStory = stories.find(s => s.id === 's-analysis') || stories[4];
                playVideo(analysisStory.title, analysisStory.category, analysisStory.thumbnail);
              }}
            />

            <div className="grid grid-cols-12 gap-6 items-stretch">
              {/* Group Standings table (Span 4) */}
              <div className="col-span-12 md:col-span-6 lg:col-span-4 h-full">
                <BentoStandings 
                  groups={groupsData} 
                  onOpenBracket={() => setIsBracketOpen(true)}
                />
              </div>

              {/* Fan Zone & voting/chat poll (Span 8) */}
              <div className="col-span-12 md:col-span-6 lg:col-span-8 h-full">
                <BentoFanZone 
                  initialPoll={initialPollOptions}
                  initialComments={initialFanComments}
                />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e5e2e1] font-sans antialiased overflow-x-hidden flex flex-col justify-between">
      
      {/* Dynamic Overlay Flash for Goal Alert Simulation */}
      {activeToast && (
        <div className="fixed top-24 right-6 z-50 animate-bounce">
          <div className="bg-surface-container-high border-2 border-[#ffd230] shadow-2xl rounded-2xl p-4 flex items-center gap-3.5 max-w-sm">
            <span className="text-3xl animate-pulse">📢</span>
            <div className="space-y-1 font-sans">
              <p className="text-[10px] uppercase font-bold tracking-widest text-[#ffd230] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Live Event Warning</span>
              </p>
              <p className="text-xs font-bold text-on-surface leading-snug">{activeToast.message}</p>
            </div>
          </div>
        </div>
      )}

      {/* Header Navigation block */}
      <Header 
        onSearch={handleSearch}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        notifications={notifications}
        clearNotifications={handleClearNotifications}
      />

      {/* Main Container Grid stage */}
      <main className="max-w-[1440px] w-full mx-auto px-6 md:px-12 py-6 flex-grow">
        {renderTabContent()}
      </main>

      {/* Footer Navigation block */}
      <Footer onNavClick={(tab) => { setActiveTab(tab); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />

      {/* Dynamic Overlay Modals */}
      <VideoPlayerModal 
        isOpen={videoModal.isOpen}
        onClose={() => setVideoModal(prev => ({ ...prev, isOpen: false }))}
        title={videoModal.title}
        category={videoModal.category}
        thumbnail={videoModal.thumbnail}
      />

      <NewsModal 
        isOpen={selectedStory !== null}
        onClose={() => setSelectedStory(null)}
        story={selectedStory}
      />

      <BracketModal 
        isOpen={isBracketOpen}
        onClose={() => setIsBracketOpen(false)}
      />

      <MatchCastDrawer 
        isOpen={selectedMatch !== null}
        onClose={() => setSelectedMatch(null)}
        match={selectedMatch}
      />

    </div>
  );
}
