export interface StageDef {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  days: number;
  startMoney: number;
  hoursPerDay: number;
  targetScore: number;
  unlockCoins: number;
  requireStageId?: number;
  rewardCoins: number;
  accentBg: string;
  accentText: string;
}

export interface MissionChoice {
  id: string;
  label: string;
  detail: string;
  moneyDelta: number;
  hoursDelta: number;
  energyDelta: number;
  scoreDelta: number;
  coinsDelta: number;
  outcome: string;
}

export interface MissionDef {
  id: string;
  category: 'การเงิน' | 'การเรียน' | 'สุขภาพ' | 'สังคม';
  title: string;
  prompt: string;
  minStage: number;
  choices: MissionChoice[];
}

export interface QuizDef {
  id: string;
  category: 'การเรียน' | 'การเงิน' | 'ชีวิตในรั้วมหาลัย' | 'ทักษะชีวิต';
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface ShopPerk {
  id: 'canteen_card' | 'tumbler' | 'planner' | 'summary_book';
  title: string;
  description: string;
  effectText: string;
  cost: number;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
}

export interface RunHistoryItem {
  id: string;
  playedAt: string;
  stageId: number;
  stageTitle: string;
  score: number;
  targetScore: number;
  passed: boolean;
  endingMoney: number;
  endingEnergy: number;
  coinsEarned: number;
  quizCorrect: number;
  quizTotal: number;
  rankTitle: string;
}

export interface PlayerProfile {
  totalCoins: number;
  unlockedStageIds: number[];
  stageBestScores: Record<number, number>;
  ownedPerkIds: ShopPerk['id'][];
  achievementIds: string[];
  history: RunHistoryItem[];
  muted: boolean;
}

export interface DayLogItem {
  day: number;
  missionTitle: string;
  choiceLabel: string;
  quizCorrect: boolean;
  scoreGain: number;
  moneyEnd: number;
}

export type ScreenMode = 'HOME' | 'PLAYING' | 'SUMMARY';
export type MainTab = 'stages' | 'shop' | 'stats';
export type DayPhase = 'MISSION' | 'MISSION_RESULT' | 'QUIZ' | 'QUIZ_RESULT';
