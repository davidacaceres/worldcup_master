
import { Team, Match, User, Phase, Prize, Group, TeamStats } from './types';

export const TEAMS: Record<string, Team> = {
  // CONMEBOL
  ARG: { id: 'ARG', name: 'Argentina', flag: '🇦🇷' },
  BRA: { id: 'BRA', name: 'Brasil', flag: '🇧🇷' },
  COL: { id: 'COL', name: 'Colombia', flag: '🇨🇴' },
  URU: { id: 'URU', name: 'Uruguay', flag: '🇺🇾' },
  PAR: { id: 'PAR', name: 'Paraguay', flag: '🇵🇾' },
  ECU: { id: 'ECU', name: 'Ecuador', flag: '🇪🇨' },

  // UEFA
  FRA: { id: 'FRA', name: 'Francia', flag: '🇫🇷' },
  ESP: { id: 'ESP', name: 'España', flag: '🇪🇸' },
  GER: { id: 'GER', name: 'Alemania', flag: '🇩🇪' },
  ENG: { id: 'ENG', name: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  POR: { id: 'POR', name: 'Portugal', flag: '🇵🇹' },
  ITA: { id: 'ITA', name: 'Italia', flag: '🇮🇹' },
  SUI: { id: 'SUI', name: 'Suiza', flag: '🇨🇭' },
  SCO: { id: 'SCO', name: 'Escocia', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿' },
  NED: { id: 'NED', name: 'Países Bajos', flag: '🇳🇱' },
  BEL: { id: 'BEL', name: 'Bélgica', flag: '🇧🇪' },
  NOR: { id: 'NOR', name: 'Noruega', flag: '🇳🇴' },
  AUT: { id: 'AUT', name: 'Austria', flag: '🇦🇹' },
  CRO: { id: 'CRO', name: 'Croacia', flag: '🇭🇷' },

  // CONCACAF
  MEX: { id: 'MEX', name: 'México', flag: '🇲🇽' },
  USA: { id: 'USA', name: 'Estados Unidos', flag: '🇺🇸' },
  CAN: { id: 'CAN', name: 'Canadá', flag: '🇨🇦' },
  HAI: { id: 'HAI', name: 'Haití', flag: '🇭🇹' },
  CUR: { id: 'CUR', name: 'Curazao', flag: '🇨🇼' }, // CUW is iso, using generic
  PAN: { id: 'PAN', name: 'Panamá', flag: '🇵🇦' },

  // CAF
  RSA: { id: 'RSA', name: 'Sudáfrica', flag: '🇿🇦' },
  MAR: { id: 'MAR', name: 'Marruecos', flag: '🇲🇦' },
  CIV: { id: 'CIV', name: 'Costa de Marfil', flag: '🇨🇮' },
  TUN: { id: 'TUN', name: 'Túnez', flag: '🇹🇳' },
  EGY: { id: 'EGY', name: 'Egipto', flag: '🇪🇬' },
  CPV: { id: 'CPV', name: 'Cabo Verde', flag: '🇨🇻' },
  SEN: { id: 'SEN', name: 'Senegal', flag: '🇸🇳' },
  ALG: { id: 'ALG', name: 'Argelia', flag: '🇩🇿' },
  GHA: { id: 'GHA', name: 'Ghana', flag: '🇬🇭' },

  // AFC
  KOR: { id: 'KOR', name: 'Corea del Sur', flag: '🇰🇷' },
  QAT: { id: 'QAT', name: 'Qatar', flag: '🇶🇦' },
  JPN: { id: 'JPN', name: 'Japón', flag: '🇯🇵' },
  IRN: { id: 'IRN', name: 'Irán', flag: '🇮🇷' },
  KSA: { id: 'KSA', name: 'Arabia Saudita', flag: '🇸🇦' },
  JOR: { id: 'JOR', name: 'Jordania', flag: '🇯🇴' },
  UZB: { id: 'UZB', name: 'Uzbekistán', flag: '🇺🇿' },

  // OFC
  AUS: { id: 'AUS', name: 'Australia', flag: '🇦🇺' }, // AFC technically but traditionally OFC context
  NZL: { id: 'NZL', name: 'Nueva Zelanda', flag: '🇳🇿' },

  // Placeholders / Repechajes / Europas genericos
  EUA: { id: 'EUA', name: 'Europa A', flag: '🇪🇺' },
  EUB: { id: 'EUB', name: 'Europa B', flag: '🇪🇺' },
  EUC: { id: 'EUC', name: 'Europa C', flag: '🇪🇺' },
  EUD: { id: 'EUD', name: 'Europa D', flag: '🇪🇺' },
  RP1: { id: 'RP1', name: 'Repechaje 1', flag: '🏳️' },
  RP2: { id: 'RP2', name: 'Repechaje 2', flag: '🏳️' },
};

// --- STATS DATA ---

// Helper to generate generic stats for teams not fully detailed
const generateMockStats = (teamId: string): TeamStats => {
    return {
        teamId,
        titles: 0,
        participations: Math.floor(Math.random() * 5) + 1,
        history: [
            {
                year: 2022,
                host: 'Qatar',
                finishPosition: 'Fase de Grupos',
                qualificationPosition: '3° en Clasificatorias',
                matches: [
                    { opponent: 'Rival A', result: 'L', score: '0-1', stage: 'Fase de Grupos' },
                    { opponent: 'Rival B', result: 'D', score: '1-1', stage: 'Fase de Grupos' },
                    { opponent: 'Rival C', result: 'W', score: '2-1', stage: 'Fase de Grupos' }
                ]
            }
        ]
    };
};

const DETAILED_STATS: Record<string, TeamStats> = {
    ARG: {
        teamId: 'ARG',
        titles: 3,
        participations: 18,
        history: [
            {
                year: 2022,
                host: 'Qatar',
                finishPosition: 'Campeón',
                qualificationPosition: '2° CONMEBOL',
                matches: [
                    { opponent: 'Arabia Saudita', result: 'L', score: '1-2', stage: 'Fase de Grupos' },
                    { opponent: 'México', result: 'W', score: '2-0', stage: 'Fase de Grupos' },
                    { opponent: 'Polonia', result: 'W', score: '2-0', stage: 'Fase de Grupos' },
                    { opponent: 'Australia', result: 'W', score: '2-1', stage: 'Octavos' },
                    { opponent: 'Países Bajos', result: 'W', score: '2-2 (4-3)', stage: 'Cuartos' },
                    { opponent: 'Croacia', result: 'W', score: '3-0', stage: 'Semifinal' },
                    { opponent: 'Francia', result: 'W', score: '3-3 (4-2)', stage: 'Final' },
                ]
            },
            {
                year: 2018,
                host: 'Rusia',
                finishPosition: 'Octavos de Final',
                qualificationPosition: '3° CONMEBOL',
                matches: [
                    { opponent: 'Islandia', result: 'D', score: '1-1', stage: 'Fase de Grupos' },
                    { opponent: 'Croacia', result: 'L', score: '0-3', stage: 'Fase de Grupos' },
                    { opponent: 'Nigeria', result: 'W', score: '2-1', stage: 'Fase de Grupos' },
                    { opponent: 'Francia', result: 'L', score: '3-4', stage: 'Octavos' },
                ]
            }
        ]
    },
    MEX: {
        teamId: 'MEX',
        titles: 0,
        participations: 17,
        history: [
             {
                year: 2022,
                host: 'Qatar',
                finishPosition: 'Fase de Grupos',
                qualificationPosition: '2° CONCACAF',
                matches: [
                    { opponent: 'Polonia', result: 'D', score: '0-0', stage: 'Fase de Grupos' },
                    { opponent: 'Argentina', result: 'L', score: '0-2', stage: 'Fase de Grupos' },
                    { opponent: 'Arabia Saudita', result: 'W', score: '2-1', stage: 'Fase de Grupos' },
                ]
            },
            {
                year: 2018,
                host: 'Rusia',
                finishPosition: 'Octavos de Final',
                qualificationPosition: '1° CONCACAF',
                matches: [
                    { opponent: 'Alemania', result: 'W', score: '1-0', stage: 'Fase de Grupos' },
                    { opponent: 'Corea del Sur', result: 'W', score: '2-1', stage: 'Fase de Grupos' },
                    { opponent: 'Suecia', result: 'L', score: '0-3', stage: 'Fase de Grupos' },
                    { opponent: 'Brasil', result: 'L', score: '0-2', stage: 'Octavos' },
                ]
            }
        ]
    },
    BRA: {
        teamId: 'BRA',
        titles: 5,
        participations: 22,
        history: [
            {
                year: 2022,
                host: 'Qatar',
                finishPosition: 'Cuartos de Final',
                qualificationPosition: '1° CONMEBOL',
                matches: [
                    { opponent: 'Serbia', result: 'W', score: '2-0', stage: 'Grupos' },
                    { opponent: 'Suiza', result: 'W', score: '1-0', stage: 'Grupos' },
                    { opponent: 'Camerún', result: 'L', score: '0-1', stage: 'Grupos' },
                    { opponent: 'Corea del Sur', result: 'W', score: '4-1', stage: 'Octavos' },
                    { opponent: 'Croacia', result: 'L', score: '1-1 (2-4)', stage: 'Cuartos' },
                ]
            }
        ]
    }
};

export const getTeamStats = (teamId: string): TeamStats => {
    return DETAILED_STATS[teamId] || generateMockStats(teamId);
};

export const SEED_PHASES: Phase[] = [
  { id: 'p1', name: 'Fase de Grupos', order: 1 },
  { id: 'p2', name: '16avos de Final', order: 2 },
  { id: 'p3', name: 'Octavos de Final', order: 3 },
  { id: 'p4', name: 'Cuartos de Final', order: 4 },
  { id: 'p5', name: 'Semifinal', order: 5 },
  { id: 'p6', name: 'Final', order: 6 },
];

export const SEED_GROUPS: Group[] = [
  { id: 'gA', name: 'Grupo A', order: 1, phaseId: 'p1' },
  { id: 'gB', name: 'Grupo B', order: 2, phaseId: 'p1' },
  { id: 'gC', name: 'Grupo C', order: 3, phaseId: 'p1' },
  { id: 'gD', name: 'Grupo D', order: 4, phaseId: 'p1' },
  { id: 'gE', name: 'Grupo E', order: 5, phaseId: 'p1' },
  { id: 'gF', name: 'Grupo F', order: 6, phaseId: 'p1' },
  { id: 'gG', name: 'Grupo G', order: 7, phaseId: 'p1' },
  { id: 'gH', name: 'Grupo H', order: 8, phaseId: 'p1' },
  { id: 'gI', name: 'Grupo I', order: 9, phaseId: 'p1' },
  { id: 'gJ', name: 'Grupo J', order: 10, phaseId: 'p1' },
  { id: 'gK', name: 'Grupo K', order: 11, phaseId: 'p1' },
  { id: 'gL', name: 'Grupo L', order: 12, phaseId: 'p1' },
];

const PHASE_GROUP = 'p1';

export const SEED_MATCHES: Match[] = [
  // --- GRUPO A ---
  {
    id: 'mA1', phaseId: PHASE_GROUP, groupId: 'gA',
    homeTeam: TEAMS.MEX, awayTeam: TEAMS.RSA,
    stadium: 'Estadio Azteca', date: '2026-06-11T17:00:00', status: 'pending'
  },
  {
    id: 'mA2', phaseId: PHASE_GROUP, groupId: 'gA',
    homeTeam: TEAMS.KOR, awayTeam: TEAMS.EUD,
    stadium: 'Estadio Guadalajara', date: '2026-06-11T23:59:00', status: 'pending' // Adjusted 00:00 to end of day or start of next
  },
  {
    id: 'mA3', phaseId: PHASE_GROUP, groupId: 'gA',
    homeTeam: TEAMS.EUD, awayTeam: TEAMS.RSA,
    stadium: 'Atlanta Stadium', date: '2026-06-18T14:00:00', status: 'pending'
  },
  {
    id: 'mA4', phaseId: PHASE_GROUP, groupId: 'gA',
    homeTeam: TEAMS.MEX, awayTeam: TEAMS.KOR,
    stadium: 'Estadio Guadalajara', date: '2026-06-18T23:00:00', status: 'pending'
  },
  {
    id: 'mA5', phaseId: PHASE_GROUP, groupId: 'gA',
    homeTeam: TEAMS.EUD, awayTeam: TEAMS.MEX,
    stadium: 'Estadio Azteca', date: '2026-06-24T23:00:00', status: 'pending'
  },
  {
    id: 'mA6', phaseId: PHASE_GROUP, groupId: 'gA',
    homeTeam: TEAMS.RSA, awayTeam: TEAMS.KOR,
    stadium: 'Estadio Monterrey', date: '2026-06-24T23:00:00', status: 'pending'
  },

  // --- GRUPO B ---
  {
    id: 'mB1', phaseId: PHASE_GROUP, groupId: 'gB',
    homeTeam: TEAMS.CAN, awayTeam: TEAMS.EUA,
    stadium: 'Toronto Stadium', date: '2026-06-12T17:00:00', status: 'pending'
  },
  {
    id: 'mB2', phaseId: PHASE_GROUP, groupId: 'gB',
    homeTeam: TEAMS.QAT, awayTeam: TEAMS.SUI,
    stadium: 'San Francisco Bay Area Stadium', date: '2026-06-13T17:00:00', status: 'pending'
  },
  {
    id: 'mB3', phaseId: PHASE_GROUP, groupId: 'gB',
    homeTeam: TEAMS.SUI, awayTeam: TEAMS.EUA,
    stadium: 'Los Angeles Stadium', date: '2026-06-18T17:00:00', status: 'pending'
  },
  {
    id: 'mB4', phaseId: PHASE_GROUP, groupId: 'gB',
    homeTeam: TEAMS.CAN, awayTeam: TEAMS.QAT,
    stadium: 'BC Place Vancouver', date: '2026-06-18T20:00:00', status: 'pending'
  },
  {
    id: 'mB5', phaseId: PHASE_GROUP, groupId: 'gB',
    homeTeam: TEAMS.SUI, awayTeam: TEAMS.CAN,
    stadium: 'BC Place Vancouver', date: '2026-06-24T17:00:00', status: 'pending'
  },
  {
    id: 'mB6', phaseId: PHASE_GROUP, groupId: 'gB',
    homeTeam: TEAMS.EUA, awayTeam: TEAMS.QAT,
    stadium: 'Seattle Stadium', date: '2026-06-24T17:00:00', status: 'pending'
  },

  // --- GRUPO C ---
  {
    id: 'mC1', phaseId: PHASE_GROUP, groupId: 'gC',
    homeTeam: TEAMS.BRA, awayTeam: TEAMS.MAR,
    stadium: 'New York / New Jersey Stadium', date: '2026-06-13T20:00:00', status: 'pending'
  },
  {
    id: 'mC2', phaseId: PHASE_GROUP, groupId: 'gC',
    homeTeam: TEAMS.HAI, awayTeam: TEAMS.SCO,
    stadium: 'Boston Stadium', date: '2026-06-13T23:00:00', status: 'pending'
  },
  {
    id: 'mC3', phaseId: PHASE_GROUP, groupId: 'gC',
    homeTeam: TEAMS.SCO, awayTeam: TEAMS.MAR,
    stadium: 'Boston Stadium', date: '2026-06-19T23:00:00', status: 'pending'
  },
  {
    id: 'mC4', phaseId: PHASE_GROUP, groupId: 'gC',
    homeTeam: TEAMS.BRA, awayTeam: TEAMS.HAI,
    stadium: 'Philadelphia Stadium', date: '2026-06-19T20:00:00', status: 'pending'
  },
  {
    id: 'mC5', phaseId: PHASE_GROUP, groupId: 'gC',
    homeTeam: TEAMS.SCO, awayTeam: TEAMS.BRA,
    stadium: 'Miami Stadium', date: '2026-06-24T20:00:00', status: 'pending'
  },
  {
    id: 'mC6', phaseId: PHASE_GROUP, groupId: 'gC',
    homeTeam: TEAMS.MAR, awayTeam: TEAMS.HAI,
    stadium: 'Atlanta Stadium', date: '2026-06-24T20:00:00', status: 'pending'
  },

  // --- GRUPO D ---
  {
    id: 'mD1', phaseId: PHASE_GROUP, groupId: 'gD',
    homeTeam: TEAMS.USA, awayTeam: TEAMS.PAR,
    stadium: 'Los Angeles Stadium', date: '2026-06-12T23:00:00', status: 'pending'
  },
  {
    id: 'mD2', phaseId: PHASE_GROUP, groupId: 'gD',
    homeTeam: TEAMS.AUS, awayTeam: TEAMS.EUC,
    stadium: 'BC Place Vancouver', date: '2026-06-13T00:00:00', status: 'pending'
  },
  {
    id: 'mD3', phaseId: PHASE_GROUP, groupId: 'gD',
    homeTeam: TEAMS.EUC, awayTeam: TEAMS.PAR,
    stadium: 'San Francisco Bay Area Stadium', date: '2026-06-19T00:00:00', status: 'pending'
  },
  {
    id: 'mD4', phaseId: PHASE_GROUP, groupId: 'gD',
    homeTeam: TEAMS.USA, awayTeam: TEAMS.AUS,
    stadium: 'Seattle Stadium', date: '2026-06-19T17:00:00', status: 'pending'
  },
  {
    id: 'mD5', phaseId: PHASE_GROUP, groupId: 'gD',
    homeTeam: TEAMS.EUC, awayTeam: TEAMS.USA,
    stadium: 'Los Angeles Stadium', date: '2026-06-25T00:00:00', status: 'pending'
  },
  {
    id: 'mD6', phaseId: PHASE_GROUP, groupId: 'gD',
    homeTeam: TEAMS.PAR, awayTeam: TEAMS.AUS,
    stadium: 'San Francisco Bay Arena Stadium', date: '2026-06-25T00:00:00', status: 'pending'
  },

  // --- GRUPO E ---
  {
    id: 'mE1', phaseId: PHASE_GROUP, groupId: 'gE',
    homeTeam: TEAMS.GER, awayTeam: TEAMS.CUR,
    stadium: 'Houston Stadium', date: '2026-06-14T15:00:00', status: 'pending'
  },
  {
    id: 'mE2', phaseId: PHASE_GROUP, groupId: 'gE',
    homeTeam: TEAMS.CIV, awayTeam: TEAMS.ECU,
    stadium: 'Philadelphia Stadium', date: '2026-06-14T21:00:00', status: 'pending'
  },
  {
    id: 'mE3', phaseId: PHASE_GROUP, groupId: 'gE',
    homeTeam: TEAMS.GER, awayTeam: TEAMS.CIV,
    stadium: 'Toronto Stadium', date: '2026-06-20T18:00:00', status: 'pending'
  },
  {
    id: 'mE4', phaseId: PHASE_GROUP, groupId: 'gE',
    homeTeam: TEAMS.CUR, awayTeam: TEAMS.ECU,
    stadium: 'Kansas City Stadium', date: '2026-06-20T22:00:00', status: 'pending'
  },
  {
    id: 'mE5', phaseId: PHASE_GROUP, groupId: 'gE',
    homeTeam: TEAMS.ECU, awayTeam: TEAMS.GER,
    stadium: 'New York / New Jersey Stadium', date: '2026-06-25T18:00:00', status: 'pending'
  },
  {
    id: 'mE6', phaseId: PHASE_GROUP, groupId: 'gE',
    homeTeam: TEAMS.CUR, awayTeam: TEAMS.CIV,
    stadium: 'Philadelphia Stadium', date: '2026-06-25T18:00:00', status: 'pending'
  },

  // --- GRUPO F ---
  {
    id: 'mF1', phaseId: PHASE_GROUP, groupId: 'gF',
    homeTeam: TEAMS.NED, awayTeam: TEAMS.JPN,
    stadium: 'Dallas Stadium', date: '2026-06-14T18:00:00', status: 'pending'
  },
  {
    id: 'mF2', phaseId: PHASE_GROUP, groupId: 'gF',
    homeTeam: TEAMS.EUB, awayTeam: TEAMS.TUN,
    stadium: 'Estadio Monterrey', date: '2026-06-14T00:00:00', status: 'pending'
  },
  {
    id: 'mF3', phaseId: PHASE_GROUP, groupId: 'gF',
    homeTeam: TEAMS.JPN, awayTeam: TEAMS.TUN,
    stadium: 'Estadio Monterrey', date: '2026-06-20T00:00:00', status: 'pending'
  },
  {
    id: 'mF4', phaseId: PHASE_GROUP, groupId: 'gF',
    homeTeam: TEAMS.NED, awayTeam: TEAMS.EUB,
    stadium: 'Houston Stadium', date: '2026-06-20T15:00:00', status: 'pending'
  },
  {
    id: 'mF5', phaseId: PHASE_GROUP, groupId: 'gF',
    homeTeam: TEAMS.TUN, awayTeam: TEAMS.NED,
    stadium: 'Dallas Stadium', date: '2026-06-25T21:00:00', status: 'pending'
  },
  {
    id: 'mF6', phaseId: PHASE_GROUP, groupId: 'gF',
    homeTeam: TEAMS.JPN, awayTeam: TEAMS.EUB,
    stadium: 'Kansas City Stadium', date: '2026-06-25T21:00:00', status: 'pending'
  },

  // --- GRUPO G ---
  {
    id: 'mG1', phaseId: PHASE_GROUP, groupId: 'gG',
    homeTeam: TEAMS.BEL, awayTeam: TEAMS.EGY,
    stadium: 'Seattle Stadium', date: '2026-06-15T17:00:00', status: 'pending'
  },
  {
    id: 'mG2', phaseId: PHASE_GROUP, groupId: 'gG',
    homeTeam: TEAMS.IRN, awayTeam: TEAMS.NZL,
    stadium: 'Los Ángeles Stadium', date: '2026-06-15T23:00:00', status: 'pending'
  },
  {
    id: 'mG3', phaseId: PHASE_GROUP, groupId: 'gG',
    homeTeam: TEAMS.BEL, awayTeam: TEAMS.IRN,
    stadium: 'Los Angeles Stadium', date: '2026-06-21T17:00:00', status: 'pending'
  },
  {
    id: 'mG4', phaseId: PHASE_GROUP, groupId: 'gG',
    homeTeam: TEAMS.EGY, awayTeam: TEAMS.NZL,
    stadium: 'BC Place Vancouver', date: '2026-06-21T23:00:00', status: 'pending'
  },
  {
    id: 'mG5', phaseId: PHASE_GROUP, groupId: 'gG',
    homeTeam: TEAMS.NZL, awayTeam: TEAMS.BEL,
    stadium: 'BC Place Vancouver', date: '2026-06-27T01:00:00', status: 'pending'
  },
  {
    id: 'mG6', phaseId: PHASE_GROUP, groupId: 'gG',
    homeTeam: TEAMS.EGY, awayTeam: TEAMS.IRN,
    stadium: 'Seattle Stadium', date: '2026-06-27T01:00:00', status: 'pending'
  },

  // --- GRUPO H ---
  {
    id: 'mH1', phaseId: PHASE_GROUP, groupId: 'gH',
    homeTeam: TEAMS.ESP, awayTeam: TEAMS.CPV,
    stadium: 'Atlanta Stadium', date: '2026-06-15T14:00:00', status: 'pending'
  },
  {
    id: 'mH2', phaseId: PHASE_GROUP, groupId: 'gH',
    homeTeam: TEAMS.KSA, awayTeam: TEAMS.URU,
    stadium: 'Miami Stadium', date: '2026-06-15T20:00:00', status: 'pending'
  },
  {
    id: 'mH3', phaseId: PHASE_GROUP, groupId: 'gH',
    homeTeam: TEAMS.ESP, awayTeam: TEAMS.KSA,
    stadium: 'Atlanta Stadium', date: '2026-06-21T14:00:00', status: 'pending'
  },
  {
    id: 'mH4', phaseId: PHASE_GROUP, groupId: 'gH',
    homeTeam: TEAMS.CPV, awayTeam: TEAMS.URU,
    stadium: 'Miami Stadium', date: '2026-06-21T20:00:00', status: 'pending'
  },
  {
    id: 'mH5', phaseId: PHASE_GROUP, groupId: 'gH',
    homeTeam: TEAMS.URU, awayTeam: TEAMS.ESP,
    stadium: 'Estadio Guadalajara', date: '2026-06-26T22:00:00', status: 'pending'
  },
  {
    id: 'mH6', phaseId: PHASE_GROUP, groupId: 'gH',
    homeTeam: TEAMS.CPV, awayTeam: TEAMS.KSA,
    stadium: 'Houston Stadium', date: '2026-06-26T22:00:00', status: 'pending'
  },

  // --- GRUPO I ---
  {
    id: 'mI1', phaseId: PHASE_GROUP, groupId: 'gI',
    homeTeam: TEAMS.FRA, awayTeam: TEAMS.SEN,
    stadium: 'New York / New Jersey Stadium', date: '2026-06-16T17:00:00', status: 'pending'
  },
  {
    id: 'mI2', phaseId: PHASE_GROUP, groupId: 'gI',
    homeTeam: TEAMS.RP2, awayTeam: TEAMS.NOR,
    stadium: 'Boston Stadium', date: '2026-06-16T19:00:00', status: 'pending'
  },
  {
    id: 'mI3', phaseId: PHASE_GROUP, groupId: 'gI',
    homeTeam: TEAMS.FRA, awayTeam: TEAMS.RP2,
    stadium: 'Philadelphia Stadium', date: '2026-06-22T19:00:00', status: 'pending'
  },
  {
    id: 'mI4', phaseId: PHASE_GROUP, groupId: 'gI',
    homeTeam: TEAMS.NOR, awayTeam: TEAMS.SEN,
    stadium: 'New York / New Jersey Stadium', date: '2026-06-22T22:00:00', status: 'pending'
  },
  {
    id: 'mI5', phaseId: PHASE_GROUP, groupId: 'gI',
    homeTeam: TEAMS.NOR, awayTeam: TEAMS.FRA,
    stadium: 'Boston Stadium', date: '2026-06-26T17:00:00', status: 'pending'
  },
  {
    id: 'mI6', phaseId: PHASE_GROUP, groupId: 'gI',
    homeTeam: TEAMS.SEN, awayTeam: TEAMS.RP2,
    stadium: 'Toronto Stadium', date: '2026-06-26T17:00:00', status: 'pending'
  },

  // --- GRUPO J ---
  {
    id: 'mJ1', phaseId: PHASE_GROUP, groupId: 'gJ',
    homeTeam: TEAMS.AUT, awayTeam: TEAMS.JOR,
    stadium: 'San Francisco Bay Area Stadium', date: '2026-06-16T02:00:00', status: 'pending'
  },
  {
    id: 'mJ2', phaseId: PHASE_GROUP, groupId: 'gJ',
    homeTeam: TEAMS.ARG, awayTeam: TEAMS.ALG,
    stadium: 'Kansas City Stadium', date: '2026-06-16T00:00:00', status: 'pending'
  },
  {
    id: 'mJ3', phaseId: PHASE_GROUP, groupId: 'gJ',
    homeTeam: TEAMS.ARG, awayTeam: TEAMS.AUT,
    stadium: 'Dallas Stadium', date: '2026-06-22T15:00:00', status: 'pending'
  },
  {
    id: 'mJ4', phaseId: PHASE_GROUP, groupId: 'gJ',
    homeTeam: TEAMS.JOR, awayTeam: TEAMS.ALG,
    stadium: 'San Francisco Bay Area Stadium', date: '2026-06-23T01:00:00', status: 'pending'
  },
  {
    id: 'mJ5', phaseId: PHASE_GROUP, groupId: 'gJ',
    homeTeam: TEAMS.JOR, awayTeam: TEAMS.ARG,
    stadium: 'Dallas Stadium', date: '2026-06-27T00:00:00', status: 'pending'
  },
  {
    id: 'mJ6', phaseId: PHASE_GROUP, groupId: 'gJ',
    homeTeam: TEAMS.ALG, awayTeam: TEAMS.AUT,
    stadium: 'Kansas City Stadium', date: '2026-06-27T00:00:00', status: 'pending'
  },

  // --- GRUPO K ---
  {
    id: 'mK1', phaseId: PHASE_GROUP, groupId: 'gK',
    homeTeam: TEAMS.POR, awayTeam: TEAMS.RP1,
    stadium: 'Houston Stadium', date: '2026-06-17T15:00:00', status: 'pending'
  },
  {
    id: 'mK2', phaseId: PHASE_GROUP, groupId: 'gK',
    homeTeam: TEAMS.UZB, awayTeam: TEAMS.COL,
    stadium: 'Estadio Azteca', date: '2026-06-17T00:00:00', status: 'pending'
  },
  {
    id: 'mK3', phaseId: PHASE_GROUP, groupId: 'gK',
    homeTeam: TEAMS.POR, awayTeam: TEAMS.UZB,
    stadium: 'Houston Stadium', date: '2026-06-23T15:00:00', status: 'pending'
  },
  {
    id: 'mK4', phaseId: PHASE_GROUP, groupId: 'gK',
    homeTeam: TEAMS.RP1, awayTeam: TEAMS.COL,
    stadium: 'Estadio Guadalajara', date: '2026-06-23T00:00:00', status: 'pending'
  },
  {
    id: 'mK5', phaseId: PHASE_GROUP, groupId: 'gK',
    homeTeam: TEAMS.COL, awayTeam: TEAMS.POR,
    stadium: 'Miami Stadium', date: '2026-06-27T21:30:00', status: 'pending'
  },
  {
    id: 'mK6', phaseId: PHASE_GROUP, groupId: 'gK',
    homeTeam: TEAMS.RP1, awayTeam: TEAMS.UZB,
    stadium: 'Atlanta Stadium', date: '2026-06-27T21:30:00', status: 'pending'
  },

  // --- GRUPO L ---
  {
    id: 'mL1', phaseId: PHASE_GROUP, groupId: 'gL',
    homeTeam: TEAMS.ENG, awayTeam: TEAMS.CRO,
    stadium: 'Dallas Stadium', date: '2026-06-17T18:00:00', status: 'pending'
  },
  {
    id: 'mL2', phaseId: PHASE_GROUP, groupId: 'gL',
    homeTeam: TEAMS.GHA, awayTeam: TEAMS.PAN,
    stadium: 'Toronto Stadium', date: '2026-06-17T21:00:00', status: 'pending'
  },
  {
    id: 'mL3', phaseId: PHASE_GROUP, groupId: 'gL',
    homeTeam: TEAMS.ENG, awayTeam: TEAMS.GHA,
    stadium: 'Boston Stadium', date: '2026-06-23T18:00:00', status: 'pending'
  },
  {
    id: 'mL4', phaseId: PHASE_GROUP, groupId: 'gL',
    homeTeam: TEAMS.CRO, awayTeam: TEAMS.PAN,
    stadium: 'Toronto Stadium', date: '2026-06-23T21:00:00', status: 'pending'
  },
  {
    id: 'mL5', phaseId: PHASE_GROUP, groupId: 'gL',
    homeTeam: TEAMS.PAN, awayTeam: TEAMS.ENG,
    stadium: 'New York / New Jersey Stadium', date: '2026-06-27T19:00:00', status: 'pending'
  },
  {
    id: 'mL6', phaseId: PHASE_GROUP, groupId: 'gL',
    homeTeam: TEAMS.CRO, awayTeam: TEAMS.GHA,
    stadium: 'Philadelphia Stadium', date: '2026-06-27T19:00:00', status: 'pending'
  }
];

export const SEED_USERS: User[] = [
  { 
    id: 'admin', 
    name: 'Administrador', 
    email: 'admin@mundialmaster.com',
    password: 'admin',
    avatar: 'https://ui-avatars.com/api/?name=Admin&background=d4af37&color=000', 
    totalPoints: 0, 
    tieBreaker: 0,
    isAdmin: true,
    isApproved: true
  },
  { 
    id: 'user', 
    name: 'Usuario Prueba', 
    email: 'user@test.com',
    password: 'user',
    avatar: 'https://ui-avatars.com/api/?name=User+Test&background=random', 
    totalPoints: 10, 
    tieBreaker: 0,
    isAdmin: false,
    isApproved: true
  },
  { 
    id: 'lionel', 
    name: 'Lionel M.', 
    email: 'leomessi@arg.com',
    password: 'goat',
    avatar: 'https://ui-avatars.com/api/?name=Lionel+M&background=random', 
    totalPoints: 45, 
    tieBreaker: 0,
    isApproved: true
  },
  { 
    id: 'cristiano', 
    name: 'Cristiano R.', 
    email: 'cr7@por.com',
    avatar: 'https://ui-avatars.com/api/?name=Cristiano+R&background=random', 
    totalPoints: 42, 
    tieBreaker: 0,
    isApproved: true
  },
  { 
    id: 'kylian', 
    name: 'Kylian M.', 
    email: 'km10@fra.com',
    avatar: 'https://ui-avatars.com/api/?name=Kylian+M&background=random', 
    totalPoints: 38, 
    tieBreaker: 0,
    isApproved: true
  },
  { 
    id: 'neymar', 
    name: 'Neymar J.', 
    email: 'ney@bra.com',
    avatar: 'https://ui-avatars.com/api/?name=Neymar+J&background=random', 
    totalPoints: 35, 
    tieBreaker: 0,
    isApproved: true
  },
  { 
    id: 'luka', 
    name: 'Luka M.', 
    email: 'lm10@cro.com',
    avatar: 'https://ui-avatars.com/api/?name=Luka+M&background=random', 
    totalPoints: 32, 
    tieBreaker: 0,
    isApproved: true
  },
  { 
    id: 'kevin', 
    name: 'Kevin D.', 
    email: 'kdb@bel.com',
    avatar: 'https://ui-avatars.com/api/?name=Kevin+D&background=random', 
    totalPoints: 28, 
    tieBreaker: 0,
    isApproved: true
  },
  { 
    id: 'erling', 
    name: 'Erling H.', 
    email: 'haaland@nor.com',
    avatar: 'https://ui-avatars.com/api/?name=Erling+H&background=random', 
    totalPoints: 25, 
    tieBreaker: 0,
    isApproved: true
  },
  { 
    id: 'robert', 
    name: 'Robert L.', 
    email: 'lewa@pol.com',
    avatar: 'https://ui-avatars.com/api/?name=Robert+L&background=random', 
    totalPoints: 22, 
    tieBreaker: 0,
    isApproved: true
  },
  { 
    id: 'mohamed', 
    name: 'Mohamed S.', 
    email: 'mosalah@egy.com',
    avatar: 'https://ui-avatars.com/api/?name=Mohamed+S&background=random', 
    totalPoints: 18, 
    tieBreaker: 0,
    isApproved: true
  },
  { 
    id: 'harry', 
    name: 'Harry K.', 
    email: 'hk9@eng.com',
    avatar: 'https://ui-avatars.com/api/?name=Harry+K&background=random', 
    totalPoints: 15, 
    tieBreaker: 0,
    isApproved: true
  },
  { 
    id: 'son', 
    name: 'Son H.', 
    email: 'sonny@kor.com',
    avatar: 'https://ui-avatars.com/api/?name=Son+H&background=random', 
    totalPoints: 12, 
    tieBreaker: 0,
    isApproved: true
  },
  { 
    id: 'vini', 
    name: 'Vinicius J.', 
    email: 'vini@bra.com',
    avatar: 'https://ui-avatars.com/api/?name=Vinicius+J&background=random', 
    totalPoints: 8, 
    tieBreaker: 0,
    isApproved: true
  }
];

export const SEED_PRIZES: Prize[] = [
  { id: 'pz1', rank: 1, title: 'Smart TV 4K 65"', description: 'Ultra HD para ver la final como se debe.', image: '📺' },
  { id: 'pz2', rank: 2, title: 'Consola Videojuegos', description: 'Next-Gen para jugar tus propios partidos.', image: '🎮' },
  { id: 'pz3', rank: 3, title: 'Camiseta Oficial', description: 'La camiseta de tu selección favorita.', image: '👕' }
];