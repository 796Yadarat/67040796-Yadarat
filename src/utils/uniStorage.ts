import type { PlayerProfile } from '../types';

const STORAGE_KEY = 'uni_life_challenge_profile_v1';

export const DEFAULT_PROFILE: PlayerProfile = {
  totalCoins: 20,
  unlockedStageIds: [1],
  stageBestScores: {},
  ownedPerkIds: [],
  achievementIds: [],
  history: [],
  muted: false,
};

export function loadProfile(): PlayerProfile {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<PlayerProfile>;
    return {
      totalCoins: typeof parsed.totalCoins === 'number' ? parsed.totalCoins : DEFAULT_PROFILE.totalCoins,
      unlockedStageIds: Array.isArray(parsed.unlockedStageIds) && parsed.unlockedStageIds.length > 0
        ? Array.from(new Set([1, ...parsed.unlockedStageIds]))
        : [1],
      stageBestScores: parsed.stageBestScores && typeof parsed.stageBestScores === 'object' ? parsed.stageBestScores : {},
      ownedPerkIds: Array.isArray(parsed.ownedPerkIds) ? parsed.ownedPerkIds : [],
      achievementIds: Array.isArray(parsed.achievementIds) ? parsed.achievementIds : [],
      history: Array.isArray(parsed.history) ? parsed.history.slice(0, 25) : [],
      muted: Boolean(parsed.muted),
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: PlayerProfile): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors gracefully.
  }
}

export function resetProfile(): PlayerProfile {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors.
  }
  return { ...DEFAULT_PROFILE, unlockedStageIds: [1], stageBestScores: {}, ownedPerkIds: [], achievementIds: [], history: [] };
}
