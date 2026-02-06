
import { Match, Phase, Prediction, User, Prize, Group } from '../types';
import { SEED_MATCHES, SEED_PHASES, SEED_USERS, SEED_PRIZES, SEED_GROUPS, TEAMS } from '../constants';

const API_URL = '/api';
const TIMEOUT_MS = 500; // Fast fallback to local DB

// Helper to get token
const getAuthHeaders = () => {
  const token = localStorage.getItem('mm_token');
  return token ? { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' };
};

// --- HELPER: Try API, fail fast to Mock ---
// This ensures that if the backend is down (Preview mode), we instantly switch to LocalStorage
const tryFetchOrMock = async <T>(
    apiCall: () => Promise<Response>,
    mockFallback: () => T | Promise<T>
): Promise<T> => {
    const timeoutPromise = new Promise<never>((_, reject) => 
        setTimeout(() => reject(new Error('Network Timeout')), TIMEOUT_MS)
    );

    try {
        // Race the API call against the timeout
        const res = await Promise.race([apiCall(), timeoutPromise]) as Response;

        // Check if response is valid JSON (sometimes servers return HTML 404s)
        const contentType = res.headers.get("content-type");
        if (contentType && contentType.includes("text/html")) {
            throw new Error("Invalid Backend Response");
        }
        
        if (!res.ok) throw new Error(res.statusText);
        return await res.json();
    } catch (e) {
        // On ANY error (Network, Timeout, 404, 500), run the mock logic
        // console.log("Using Local DB fallback");
        return await mockFallback();
    }
};

// --- MOCK STORAGE HELPERS (Local Database) ---

const getMockData = <T>(key: string, seed: T[]): T[] => {
  const stored = localStorage.getItem(key);
  if (!stored) {
      // Initialize if empty
      localStorage.setItem(key, JSON.stringify(seed));
      return seed;
  }
  return JSON.parse(stored);
};

const saveMockData = <T>(key: string, data: T[]) => {
  localStorage.setItem(key, JSON.stringify(data));
};

const addMockData = <T>(key: string, item: T, seed: T[]) => {
  const current = getMockData(key, seed);
  current.push(item);
  localStorage.setItem(key, JSON.stringify(current));
};

export const db = {
  init: async () => {},

  login: async (identifier: string, password: string): Promise<User> => {
      return tryFetchOrMock(
          () => fetch(`${API_URL}/login`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ identifier, password })
          }),
          () => {
              const users = getMockData('mm_mock_users', SEED_USERS);
              const user = users.find(u => (u.id === identifier || u.email === identifier) && u.password === password);
              
              if (!user) throw new Error('Usuario o clave incorrectos');
              if (!user.isApproved) throw new Error('Cuenta pendiente de aprobación.');

              // Create a fake token for local auth
              const token = `mock-token-${user.id}`;
              localStorage.setItem('mm_token', token);
              localStorage.setItem('mm_user', JSON.stringify(user));
              return user;
          }
      );
  },

  register: async (data: { name: string, username: string, email: string, password: string, avatar?: string }): Promise<{user: User, approved: boolean}> => {
      return tryFetchOrMock(
          () => fetch(`${API_URL}/register`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(data)
          }),
          () => {
            const users = getMockData('mm_mock_users', SEED_USERS);
            if (users.find(u => u.id === data.username || u.email === data.email)) {
                throw new Error('Usuario o email ya registrado');
            }

            const allowed = ['mundialmaster.com', 'gmail.com'];
            const domain = data.email.split('@')[1];
            const isApproved = allowed.includes(domain);

            const newUser: User = {
                id: data.username,
                name: data.name,
                email: data.email,
                password: data.password,
                avatar: data.avatar || `https://ui-avatars.com/api/?name=${data.name}`,
                totalPoints: 0,
                tieBreaker: 0,
                isApproved,
                isAdmin: false
            };

            saveMockData('mm_mock_users', [...users, newUser]);
            
            if (isApproved) {
                localStorage.setItem('mm_token', `mock-token-${newUser.id}`);
                localStorage.setItem('mm_user', JSON.stringify(newUser));
            }
            return { user: newUser, approved: isApproved };
          }
      );
  },

  logout: () => {
    localStorage.removeItem('mm_token');
    localStorage.removeItem('mm_user');
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('mm_token');
  },

  approveUser: async (userId: string): Promise<void> => {
     return tryFetchOrMock(
         () => fetch(`${API_URL}/admin/users/${userId}/approve`, { method: 'POST', headers: getAuthHeaders() }),
         () => {
             const users = getMockData('mm_mock_users', SEED_USERS);
             const idx = users.findIndex(u => u.id === userId);
             if (idx >= 0) {
                 users[idx].isApproved = true;
                 saveMockData('mm_mock_users', users);
             }
         }
     );
  },

  getPhases: async (): Promise<Phase[]> => {
      return tryFetchOrMock(
          () => fetch(`${API_URL}/phases`),
          () => getMockData('mm_mock_phases', SEED_PHASES)
      );
  },

  getGroups: async (): Promise<Group[]> => {
      return tryFetchOrMock(
          () => fetch(`${API_URL}/groups`),
          () => getMockData('mm_mock_groups', SEED_GROUPS)
      );
  },

  getMatches: async (phaseId?: string): Promise<Match[]> => {
      return tryFetchOrMock(
          () => {
              const query = phaseId ? `?phaseId=${phaseId}` : '';
              return fetch(`${API_URL}/matches${query}`);
          },
          () => {
              let matches = getMockData('mm_mock_matches', SEED_MATCHES);
              if (phaseId && phaseId !== 'all') {
                  matches = matches.filter(m => m.phaseId === phaseId);
              }
              return matches;
          }
      );
  },

  getUsers: async (): Promise<User[]> => {
      return tryFetchOrMock(
          () => fetch(`${API_URL}/users`),
          () => getMockData('mm_mock_users', SEED_USERS)
      );
  },

  getPrizes: async (): Promise<Prize[]> => {
      return tryFetchOrMock(
          () => fetch(`${API_URL}/prizes`),
          () => SEED_PRIZES
      );
  },

  getCurrentUser: async (): Promise<User | null> => {
      return tryFetchOrMock(
          () => fetch(`${API_URL}/users/me`, { headers: getAuthHeaders() }),
          () => {
              const stored = localStorage.getItem('mm_user');
              return stored ? JSON.parse(stored) : null;
          }
      );
  },

  getUserPredictions: async (userId: string): Promise<Prediction[]> => {
      return tryFetchOrMock(
          () => fetch(`${API_URL}/predictions/me`, { headers: getAuthHeaders() }),
          () => {
              const userStr = localStorage.getItem('mm_user');
              if (!userStr) return [];
              const u = JSON.parse(userStr);
              // Filter local predictions by user ID
              const allPreds = getMockData<Prediction>('mm_mock_predictions', []);
              return allPreds.filter(p => p.userId === u.id);
          }
      );
  },

  // Used for ranking breakdown calculations
  getAllPredictions: async (): Promise<Prediction[]> => {
      return tryFetchOrMock(
          () => fetch(`${API_URL}/predictions`),
          () => getMockData<Prediction>('mm_mock_predictions', [])
      );
  },

  savePrediction: async (input: Omit<Prediction, 'id' | 'timestamp'>): Promise<Prediction> => {
      return tryFetchOrMock(
          () => fetch(`${API_URL}/predictions`, {
              method: 'POST',
              headers: getAuthHeaders(),
              body: JSON.stringify(input)
          }),
          () => {
              const allPreds = getMockData<Prediction>('mm_mock_predictions', []);
              // Remove existing prediction for this match/user
              const filtered = allPreds.filter(p => !(p.userId === input.userId && p.matchId === input.matchId));
              
              const newPred: Prediction = {
                  ...input,
                  id: Math.random().toString(36).substr(2, 9),
                  timestamp: Date.now()
              };
              
              filtered.push(newPred);
              saveMockData('mm_mock_predictions', filtered);
              return newPred;
          }
      );
  },

  // --- ADMIN WRITE METHODS ---
  createPhase: async (name: string, order: number) => {
      return tryFetchOrMock(
          () => Promise.reject(), // Force mock
          () => addMockData('mm_mock_phases', { id: `p${Date.now()}`, name, order }, SEED_PHASES)
      );
  },
  createGroup: async (name: string, order: number, phaseId: string) => {
      return tryFetchOrMock(
          () => Promise.reject(),
          () => addMockData('mm_mock_groups', { id: `g${Date.now()}`, name, order, phaseId }, SEED_GROUPS)
      );
  },
  createMatch: async (homeTeamId: string | undefined, awayTeamId: string | undefined, date: string, phaseId: string, groupId?: string, homePH?: string, awayPH?: string, stadium?: string) => {
      return tryFetchOrMock(
          () => fetch(`${API_URL}/admin/matches`, {
              method: 'POST',
              headers: getAuthHeaders(),
              body: JSON.stringify({ homeTeamId, awayTeamId, date, phaseId, groupId, homePlaceholder: homePH, awayPlaceholder: awayPH, stadium })
          }),
          () => {
              const m: Match = { 
                  id: `m${Date.now()}`, 
                  homeTeam: homeTeamId ? TEAMS[homeTeamId] : undefined, 
                  awayTeam: awayTeamId ? TEAMS[awayTeamId] : undefined, 
                  homePlaceholder: homePH,
                  awayPlaceholder: awayPH,
                  date, 
                  phaseId, 
                  groupId, 
                  stadium,
                  status: 'pending' 
              };
              addMockData('mm_mock_matches', m, SEED_MATCHES);
          }
      );
  },
  
  deleteMatch: async (matchId: string) => {
      return tryFetchOrMock(
          () => fetch(`${API_URL}/admin/matches/${matchId}`, {
              method: 'DELETE',
              headers: getAuthHeaders()
          }),
          () => {
              const matches = getMockData('mm_mock_matches', SEED_MATCHES);
              const filtered = matches.filter(m => m.id !== matchId);
              saveMockData('mm_mock_matches', filtered);
          }
      );
  },

  submitMatchResult: async (matchId: string, homeScore: number, awayScore: number, isFinal: boolean = false) => {
      return tryFetchOrMock(
          () => fetch(`${API_URL}/admin/matches/${matchId}/result`, {
              method: 'POST',
              headers: getAuthHeaders(),
              body: JSON.stringify({ homeScore, awayScore, isFinal })
          }),
          () => {
              const matches = getMockData('mm_mock_matches', SEED_MATCHES);
              const matchIdx = matches.findIndex(m => m.id === matchId);
              let updatedMatch = null;
              
              if (matchIdx >= 0) {
                  // Only set finished if isFinal is true
                  const status = isFinal ? 'finished' : 'pending';
                  updatedMatch = { ...matches[matchIdx], actualHomeScore: homeScore, actualAwayScore: awayScore, status };
                  matches[matchIdx] = updatedMatch;
                  saveMockData('mm_mock_matches', matches);
              }

              // Logic for points calculation only if Final
              if (isFinal) {
                  const allPredictions = getMockData<Prediction>('mm_mock_predictions', []);
                  const updatedPredictions = allPredictions.map(pred => {
                     if (pred.matchId === matchId) {
                        let points = 0;
                        const pH = pred.homeScore;
                        const pA = pred.awayScore;
                        const isExact = pH === homeScore && pA === awayScore;
                        if (isExact) points = 5;
                        else {
                          const actualSign = Math.sign(homeScore - awayScore);
                          const predSign = Math.sign(pH - pA);
                          if (actualSign === predSign) points = 3;
                          else if (pH === homeScore || pA === awayScore) points = 1;
                        }
                        
                        if (points > 0) {
                            const users = getMockData('mm_mock_users', SEED_USERS);
                            const uIdx = users.findIndex(u => u.id === pred.userId);
                            if(uIdx >= 0) {
                                users[uIdx].totalPoints += points;
                                saveMockData('mm_mock_users', users);
                            }
                        }
                        return { ...pred, points };
                     }
                     return pred;
                  });
                  saveMockData('mm_mock_predictions', updatedPredictions);
              }

              return { success: true, match: updatedMatch };
          }
      );
  }
};
