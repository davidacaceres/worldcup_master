
export interface Team {
  id: string;
  name: string;
  flag: string;
}

export interface Phase {
  id: string;
  name: string;
  order: number;
}

export interface Group {
  id: string;
  name: string;
  order: number;
  phaseId: string;
}

export interface Match {
  id: string;
  phaseId: string; // Foreign Key to Phase
  groupId?: string; // Foreign Key to Group (Optional)
  homeTeam?: Team; // Optional: Undefined if not yet decided
  awayTeam?: Team; // Optional
  homePlaceholder?: string; // Text like "1st Group A"
  awayPlaceholder?: string; // Text like "2nd Group B"
  date: string;
  stadium?: string; // New field
  status: 'pending' | 'finished';
  actualHomeScore?: number;
  actualAwayScore?: number;
}

export interface Prediction {
  id: string;
  userId: string;
  matchId: string;
  homeScore: number;
  awayScore: number;
  timestamp: number;
  points?: number; // Puntos obtenidos en este pronóstico específico
}

export interface User {
  id: string; // Username
  email: string;
  password?: string; // Optional because we don't always send it back
  name: string;
  avatar: string;
  totalPoints: number;
  tieBreaker: number;
  isAdmin?: boolean;
  isApproved: boolean;
}

export interface Prize {
  id: string;
  rank: number;
  title: string;
  description: string;
  image: string;
}

export enum ScoringRules {
  EXACT_SCORE = 5,
  CORRECT_OUTCOME = 3,
  PARTIAL_ACCURACY = 1,
  ZERO = 0
}

// --- Team Stats Types ---

export interface MatchHistory {
  opponent: string;
  result: 'W' | 'L' | 'D';
  score: string; // e.g. "2-1"
  stage: string; // e.g. "Fase de Grupos"
}

export interface WorldCupHistory {
  year: number;
  host: string;
  finishPosition: string; // e.g. "Campeón", "Octavos de Final"
  qualificationPosition: string; // e.g. "1° CONMEBOL", "Repechaje"
  matches: MatchHistory[];
}

export interface TeamStats {
  teamId: string;
  titles: number;
  participations: number;
  history: WorldCupHistory[];
}

// --- Socket Types ---

export interface ConnectedUser {
  socketId: string;
  userId: string;
  name: string;
  avatar: string;
}

export interface Winner {
  userId: string;
  name: string;
  avatar: string;
  points: number;
}

export interface MatchResultEvent {
  matchId: string;
  homeTeam?: Team;
  awayTeam?: Team;
  homePlaceholder?: string;
  awayPlaceholder?: string;
  homeScore: number;
  awayScore: number;
  winners: Winner[];
}
