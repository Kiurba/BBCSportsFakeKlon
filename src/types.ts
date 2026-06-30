export interface MatchEvent {
  id: string;
  type: 'goal' | 'card-yellow' | 'card-red' | 'sub';
  minute: number;
  player: string;
  detail?: string;
  team: 'A' | 'B';
}

export interface MatchStats {
  possession: [number, number]; // [TeamA, TeamB]
  shots: [number, number];
  shotsOnTarget: [number, number];
  fouls: [number, number];
  yellowCards: [number, number];
  redCards: [number, number];
  passes: [number, number];
}

export interface Player {
  name: string;
  number: number;
  position: 'GK' | 'DEF' | 'MID' | 'FWD';
  photo?: string;
}

export interface MatchLineups {
  teamA: Player[];
  teamB: Player[];
}

export interface Match {
  id: string;
  teamA: string;
  teamB: string;
  teamACode: string;
  teamBCode: string;
  scoreA: number;
  scoreB: number;
  time: string;
  status: 'LIVE' | 'HT' | 'FT' | 'UPCOMING';
  group: string;
  events: MatchEvent[];
  stats: MatchStats;
  lineups: MatchLineups;
}

export interface Story {
  id: string;
  title: string;
  summary: string;
  content: string;
  time: string;
  category: 'NEWS' | 'ANALYSIS' | 'PREDICTION' | 'BREAKING';
  thumbnail: string;
  comments: Comment[];
}

export interface Standing {
  teamName: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDiff: number;
  points: number;
}

export interface GroupData {
  groupName: string; // "Group A", "Group B", etc.
  standings: Standing[];
}

export interface PollOption {
  id: string;
  name: string;
  votes: number;
  percentage: number;
}

export interface Comment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  time: string;
  likes: number;
  hasLiked?: boolean;
}
