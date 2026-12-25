import { useCallback, useState } from 'react';
import { getRankTitle, MISSIONS, QUIZZES, STAGES } from './data/uniData';
import type {
  DayLogItem,
  DayPhase,
  MainTab,
  MissionChoice,
  MissionDef,
  PlayerProfile,
  QuizDef,
  RunHistoryItem,
  ScreenMode,
  ShopPerk,
  StageDef,
} from './types';
import {
  playCoinSound,
  playCorrectSound,
  playStageClearSound,
  playTapSound,
  playWrongSound,
} from './utils/sound';
import { loadProfile, resetProfile, saveProfile } from './utils/uniStorage';
import { TopNav } from './components/TopNav';
import { HomeView } from './components/HomeView';
import { GamePlayView } from './components/GamePlayView';
import { SummaryView } from './components/SummaryView';
import { ShopView } from './components/ShopView';
import { StatsView } from './components/StatsView';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

interface ActiveRunSummary {
  stage: StageDef;
  passed: boolean;
  score: number;
  endingMoney: number;
  endingEnergy: number;
  quizCorrect: number;
  quizTotal: number;
  coinsEarned: number;
  bonusCoins: number;
  newlyUnlockedStageTitle: string | null;
  newlyUnlockedAchievements: string[];
  rankTitle: string;
  logs: DayLogItem[];
}

export default function App() {
  const [profile, setProfile] = useState<PlayerProfile>(() => loadProfile());
  const [screen, setScreen] = useState<ScreenMode>('HOME');
  const [activeTab, setActiveTab] = useState<MainTab>('stages');
  const [toast, setToast] = useState<string | null>(null);

  // Active stage run state
  const [currentStage, setCurrentStage] = useState<StageDef>(STAGES[0]);
  const [day, setDay] = useState(1);
  const [dayPhase, setDayPhase] = useState<DayPhase>('MISSION');
  const [stageMissions, setStageMissions] = useState<MissionDef[]>([]);
  const [stageQuizzes, setStageQuizzes] = useState<QuizDef[]>([]);
  const [money, setMoney] = useState(0);
  const [hoursMax, setHoursMax] = useState(6);
  const [hoursLeft, setHoursLeft] = useState(6);
  const [energy, setEnergy] = useState(80);
  const [score, setScore] = useState(0);
  const [sessionCoins, setSessionCoins] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<MissionChoice | null>(null);
  const [selectedQuizIdx, setSelectedQuizIdx] = useState<number | null>(null);
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);
  const [dayScoreStart, setDayScoreStart] = useState(0);
  const [logs, setLogs] = useState<DayLogItem[]>([]);
  const [summary, setSummary] = useState<ActiveRunSummary | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2400);
  }, []);

  const updateProfile = useCallback((updater: (prev: PlayerProfile) => PlayerProfile) => {
    setProfile((prev) => {
      const next = updater(prev);
      saveProfile(next);
      return next;
    });
  }, []);

  const startStage = useCallback(
    (stage: StageDef) => {
      playTapSound(profile.muted);
      const hasCanteen = profile.ownedPerkIds.includes('canteen_card');
      const hasTumbler = profile.ownedPerkIds.includes('tumbler');
      const hasPlanner = profile.ownedPerkIds.includes('planner');

      const eligibleMissions = MISSIONS.filter((m) => m.minStage <= stage.id);
      const pickedMissions = shuffle(eligibleMissions).slice(0, stage.days);
      const pickedQuizzes = shuffle(QUIZZES).slice(0, stage.days);

      const startHours = stage.hoursPerDay + (hasPlanner ? 1 : 0);

      setCurrentStage(stage);
      setStageMissions(pickedMissions);
      setStageQuizzes(pickedQuizzes);
      setDay(1);
      setDayPhase('MISSION');
      setMoney(stage.startMoney + (hasCanteen ? 200 : 0));
      setHoursMax(startHours);
      setHoursLeft(startHours);
      setEnergy(Math.min(100, 80 + (hasTumbler ? 15 : 0)));
      setScore(0);
      setDayScoreStart(0);
      setSessionCoins(0);
      setSelectedChoice(null);
      setSelectedQuizIdx(null);
      setQuizCorrectCount(0);
      setLogs([]);
      setSummary(null);
      setScreen('PLAYING');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [profile.muted, profile.ownedPerkIds],
  );

  const handleQuickStart = useCallback(() => {
    if (screen === 'PLAYING') {
      startStage(currentStage);
      return;
    }
    const latest =
      [...STAGES].reverse().find((s) => profile.unlockedStageIds.includes(s.id)) || STAGES[0];
    startStage(latest);
  }, [currentStage, profile.unlockedStageIds, screen, startStage]);

  const handleUnlockStage = useCallback(
    (stage: StageDef) => {
      if (profile.unlockedStageIds.includes(stage.id) || profile.totalCoins < stage.unlockCoins) {
        return;
      }
      playCoinSound(profile.muted);
      updateProfile((prev) => ({
        ...prev,
        totalCoins: prev.totalCoins - stage.unlockCoins,
        unlockedStageIds: Array.from(new Set([...prev.unlockedStageIds, stage.id])).sort((a, b) => a - b),
      }));
      showToast(`ปลดล็อกด่าน "${stage.title}" แล้ว!`);
    },
    [profile.muted, profile.totalCoins, profile.unlockedStageIds, showToast, updateProfile],
  );

  const handleBuyPerk = useCallback(
    (perk: ShopPerk) => {
      if (profile.ownedPerkIds.includes(perk.id) || profile.totalCoins < perk.cost) return;
      playCoinSound(profile.muted);
      updateProfile((prev) => ({
        ...prev,
        totalCoins: prev.totalCoins - perk.cost,
        ownedPerkIds: [...prev.ownedPerkIds, perk.id],
        achievementIds: Array.from(new Set([...prev.achievementIds, 'shopper'])),
      }));
      showToast(`ได้รับไอเทม "${perk.title}" เรียบร้อย!`);
    },
    [profile.muted, profile.ownedPerkIds, profile.totalCoins, showToast, updateProfile],
  );

  const handleToggleMute = useCallback(() => {
    updateProfile((prev) => ({ ...prev, muted: !prev.muted }));
  }, [updateProfile]);

  const handleChooseMission = useCallback(
    (choice: MissionChoice) => {
      playTapSound(profile.muted);
      setSelectedChoice(choice);
      setMoney((prev) => Math.max(0, prev + choice.moneyDelta));
      setHoursLeft((prev) => Math.max(0, prev + choice.hoursDelta));
      setEnergy((prev) => Math.max(0, Math.min(100, prev + choice.energyDelta)));
      setScore((prev) => prev + choice.scoreDelta);
      setSessionCoins((prev) => prev + choice.coinsDelta);
      setDayPhase('MISSION_RESULT');
    },
    [profile.muted],
  );

  const handleGoToQuiz = useCallback(() => {
    playTapSound(profile.muted);
    setDayPhase('QUIZ');
  }, [profile.muted]);

  const handleAnswerQuiz = useCallback(
    (optionIdx: number) => {
      if (dayPhase !== 'QUIZ') return;
      const quiz = stageQuizzes[day - 1];
      if (!quiz) return;

      const isCorrect = optionIdx === quiz.answerIndex;
      const hasQuizBonus = profile.ownedPerkIds.includes('summary_book');
      const scoreGain = isCorrect ? 25 + (hasQuizBonus ? 8 : 0) : 5;
      const coinGain = isCorrect ? 10 : 2;

      if (isCorrect) {
        playCorrectSound(profile.muted);
        setQuizCorrectCount((prev) => prev + 1);
      } else {
        playWrongSound(profile.muted);
      }

      setSelectedQuizIdx(optionIdx);
      setScore((prev) => prev + scoreGain);
      setSessionCoins((prev) => prev + coinGain);
      setDayPhase('QUIZ_RESULT');
    },
    [day, dayPhase, profile.muted, profile.ownedPerkIds, stageQuizzes],
  );

  const handleAdvanceDay = useCallback(() => {
    const mission = stageMissions[day - 1];
    const quiz = stageQuizzes[day - 1];
    const quizWasCorrect = selectedQuizIdx !== null && quiz ? selectedQuizIdx === quiz.answerIndex : false;

    const currentDayLog: DayLogItem = {
      day,
      missionTitle: mission?.title || `ภารกิจวันที่ ${day}`,
      choiceLabel: selectedChoice?.label || '',
      quizCorrect: quizWasCorrect,
      scoreGain: score - dayScoreStart,
      moneyEnd: money,
    };

    const updatedLogs = [...logs, currentDayLog];
    setLogs(updatedLogs);

    if (day < currentStage.days) {
      playTapSound(profile.muted);
      setDay((prev) => prev + 1);
      setHoursLeft(hoursMax);
      setDayScoreStart(score);
      setSelectedChoice(null);
      setSelectedQuizIdx(null);
      setDayPhase('MISSION');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Complete stage & persist results
    const passed = score >= currentStage.targetScore;
    const bonusCoins = passed ? currentStage.rewardCoins : 0;
    const rankTitle = getRankTitle(score, currentStage.targetScore);

    let newlyUnlockedStageTitle: string | null = null;
    const nextStageDef = STAGES.find((s) => s.id === currentStage.id + 1) || null;
    const newlyUnlockedAchievements: string[] = [];

    if (passed) {
      playStageClearSound(profile.muted);
    } else {
      playTapSound(profile.muted);
    }

    updateProfile((prev) => {
      const nextUnlockedStages = [...prev.unlockedStageIds];
      if (passed && nextStageDef && !nextUnlockedStages.includes(nextStageDef.id)) {
        nextUnlockedStages.push(nextStageDef.id);
        newlyUnlockedStageTitle = nextStageDef.title;
      }

      const nextAch = new Set(prev.achievementIds);
      const maybeAdd = (id: string, condition: boolean) => {
        if (condition && !nextAch.has(id)) {
          nextAch.add(id);
          newlyUnlockedAchievements.push(id);
        }
      };

      maybeAdd('first_clear', passed && currentStage.id === 1);
      maybeAdd('saver', money >= 1000);
      maybeAdd('quiz_whiz', quizCorrectCount === currentStage.days);
      maybeAdd('energy_pro', energy >= 75);
      maybeAdd('graduate', passed && currentStage.id === 4);

      const bestForStage = prev.stageBestScores[currentStage.id];
      const nextBestScores = {
        ...prev.stageBestScores,
        [currentStage.id]: bestForStage !== undefined ? Math.max(bestForStage, score) : score,
      };

      const historyEntry: RunHistoryItem = {
        id: `${Date.now()}`,
        playedAt: new Date().toISOString(),
        stageId: currentStage.id,
        stageTitle: currentStage.title,
        score,
        targetScore: currentStage.targetScore,
        passed,
        endingMoney: money,
        endingEnergy: energy,
        coinsEarned: sessionCoins + bonusCoins,
        quizCorrect: quizCorrectCount,
        quizTotal: currentStage.days,
        rankTitle,
      };

      return {
        ...prev,
        totalCoins: prev.totalCoins + sessionCoins + bonusCoins,
        unlockedStageIds: nextUnlockedStages.sort((a, b) => a - b),
        stageBestScores: nextBestScores,
        achievementIds: Array.from(nextAch),
        history: [historyEntry, ...prev.history].slice(0, 25),
      };
    });

    setSummary({
      stage: currentStage,
      passed,
      score,
      endingMoney: money,
      endingEnergy: energy,
      quizCorrect: quizCorrectCount,
      quizTotal: currentStage.days,
      coinsEarned: sessionCoins,
      bonusCoins,
      newlyUnlockedStageTitle,
      newlyUnlockedAchievements,
      rankTitle,
      logs: updatedLogs,
    });
    setScreen('SUMMARY');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [
    currentStage,
    day,
    dayScoreStart,
    energy,
    hoursMax,
    logs,
    money,
    profile.muted,
    quizCorrectCount,
    score,
    selectedChoice,
    selectedQuizIdx,
    sessionCoins,
    stageMissions,
    stageQuizzes,
    updateProfile,
  ]);

  const handleResetAll = useCallback(() => {
    const fresh = resetProfile();
    setProfile(fresh);
    setScreen('HOME');
    setActiveTab('stages');
    showToast('รีเซ็ตข้อมูลทั้งหมดเรียบร้อยแล้ว');
  }, [showToast]);

  const currentMission = stageMissions[day - 1] || MISSIONS[0];
  const currentQuiz = stageQuizzes[day - 1] || QUIZZES[0];
  const nextStageForSummary =
    summary ? STAGES.find((s) => s.id === summary.stage.id + 1) || null : null;

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#223047]">
      <TopNav
        activeTab={activeTab}
        isPlaying={screen === 'PLAYING'}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          setScreen('HOME');
        }}
        onQuickStart={handleQuickStart}
      />

      {toast && (
        <div
          role="status"
          className="animate-soft-pop fixed bottom-5 left-1/2 z-40 -translate-x-1/2 rounded-2xl border border-[#C8ECDF] bg-white px-5 py-3 text-sm font-medium text-[#117558] shadow-lg"
        >
          {toast}
        </div>
      )}

      <main className="mx-auto max-w-[1160px] px-4 py-6 sm:px-6 sm:py-8">
        {screen === 'HOME' && activeTab === 'stages' && (
          <HomeView
            profile={profile}
            onStartStage={startStage}
            onUnlockStage={handleUnlockStage}
            onGoShop={() => setActiveTab('shop')}
          />
        )}

        {screen === 'HOME' && activeTab === 'shop' && (
          <ShopView profile={profile} onBuyPerk={handleBuyPerk} />
        )}

        {screen === 'HOME' && activeTab === 'stats' && (
          <StatsView profile={profile} onResetAll={handleResetAll} />
        )}

        {screen === 'PLAYING' && (
          <GamePlayView
            stage={currentStage}
            day={day}
            dayPhase={dayPhase}
            money={money}
            hoursLeft={hoursLeft}
            hoursMax={hoursMax}
            energy={energy}
            score={score}
            sessionCoins={sessionCoins}
            currentMission={currentMission}
            selectedChoice={selectedChoice}
            currentQuiz={currentQuiz}
            selectedQuizIdx={selectedQuizIdx}
            ownedPerkIds={profile.ownedPerkIds}
            logs={logs}
            muted={profile.muted}
            onToggleMute={handleToggleMute}
            onChooseMission={handleChooseMission}
            onGoToQuiz={handleGoToQuiz}
            onAnswerQuiz={handleAnswerQuiz}
            onAdvanceDay={handleAdvanceDay}
            onExitHome={() => {
              setScreen('HOME');
              setActiveTab('stages');
            }}
          />
        )}

        {screen === 'SUMMARY' && summary && (
          <SummaryView
            stage={summary.stage}
            nextStage={nextStageForSummary}
            passed={summary.passed}
            score={summary.score}
            endingMoney={summary.endingMoney}
            endingEnergy={summary.endingEnergy}
            quizCorrect={summary.quizCorrect}
            quizTotal={summary.quizTotal}
            coinsEarned={summary.coinsEarned}
            bonusCoins={summary.bonusCoins}
            newlyUnlockedStageTitle={summary.newlyUnlockedStageTitle}
            newlyUnlockedAchievements={summary.newlyUnlockedAchievements}
            rankTitle={summary.rankTitle}
            logs={summary.logs}
            onRetry={() => startStage(summary.stage)}
            onNextStage={startStage}
            onBackHome={() => {
              setScreen('HOME');
              setActiveTab('stages');
            }}
          />
        )}
      </main>
    </div>
  );
}
