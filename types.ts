
export enum Position {
  GUARD = 'Guard',
  FORWARD = 'Forward',
  CENTER = 'Center'
}

export interface BoxScore {
  opponent: string;
  points: number;
  rebounds: number;
  assists: number;
  date: string;
}

export interface Player {
  id: string;
  name: string;
  team: string;
  seed: number;
  region: string;
  position: Position;
  pointsPerGame: number;
  totalPoints: number;
  roundPoints: number[]; // Scores for 6 rounds: 64, 32, 16, 8, 4, Final
  isDrafted: boolean;
  draftedBy?: string;
  isEliminated?: boolean; // New field to track tournament status
  rank?: number;
  isFavorite?: boolean;
  // Deep dive fields
  height?: string;
  weight?: string;
  highSchool?: string;
  recentGames?: BoxScore[];
  // Real world links
  photoUrl?: string;
  profileUrl?: string; // Renamed from ncaaUrl
}

export interface FantasyTeam {
  id: string;
  name: string;
  owner: string;
  ownerRealName?: string;
  profilePic?: string;
  roster: Player[];
  totalScore: number;
}

export interface DraftState {
  isStarted: boolean;
  isCompleted: boolean;
  currentRound: number;
  currentPickIndex: number;
  pickOrder: string[];
  isSnakeForward: boolean;
}

export interface League {
  id: string;
  name: string;
  inviteCode: string;
  teams: FantasyTeam[];
  draftState: DraftState;
  players: Player[];
}
