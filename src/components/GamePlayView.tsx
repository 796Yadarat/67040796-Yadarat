import {
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  Clock,
  Coins,
  HelpCircle,
  Sparkles,
  Volume2,
  VolumeX,
  Wallet,
  XCircle,
} from 'lucide-react';
import { SHOP_PERKS } from '../data/uniData';
import type {
  DayLogItem,
  DayPhase,
  MissionChoice,
  MissionDef,
  QuizDef,
  ShopPerk,
  StageDef,
} from '../types';

interface GamePlayViewProps {
  stage: StageDef;
  day: number;
  dayPhase: DayPhase;
  money: number;
  hoursLeft: number;
  hoursMax: number;
  energy: number;
  score: number;
  sessionCoins: number;
  currentMission: MissionDef;
  selectedChoice: MissionChoice | null;
  currentQuiz: QuizDef;
  selectedQuizIdx: number | null;
  ownedPerkIds: ShopPerk['id'][];
  logs: DayLogItem[];
  muted: boolean;
  onToggleMute: () => void;
  onChooseMission: (choice: MissionChoice) => void;
  onGoToQuiz: () => void;
  onAnswerQuiz: (optionIdx: number) => void;
  onAdvanceDay: () => void;
  onExitHome: () => void;
}

function formatDelta(val: number, unit: string, prefix = ''): string {
  const sign = val > 0 ? '+' : '';
  return `${sign}${prefix}${Math.abs(val) === val ? val : val}${unit}`;
}

export function GamePlayView({
  stage,
  day,
  dayPhase,
  money,
  hoursLeft,
  hoursMax,
  energy,
  score,
  sessionCoins,
  currentMission,
  selectedChoice,
  currentQuiz,
  selectedQuizIdx,
  ownedPerkIds,
  logs,
  muted,
  onToggleMute,
  onChooseMission,
  onGoToQuiz,
  onAnswerQuiz,
  onAdvanceDay,
  onExitHome,
}: GamePlayViewProps) {
  const hasQuizBonus = ownedPerkIds.includes('summary_book');
  const quizCorrectBonus = hasQuizBonus ? 8 : 0;
  const energyLow = energy < 30;
  const scorePct = Math.min(100, Math.round((score / stage.targetScore) * 100));
  const isLastDay = day >= stage.days;

  return (
    <div className="space-y-5">
      {/* Top Stage Context Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExitHome}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2 text-xs font-medium text-[#5B6B83] cursor-pointer transition-colors hover:bg-white hover:text-[#223047] sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>กลับหน้าด่าน</span>
        </button>

        <div className="flex items-center gap-3 text-xs text-[#5B6B83] sm:text-sm">
          <span className="font-display font-medium text-[#223047]">{stage.title}</span>
          <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
          <span className="font-mono font-medium text-[#2E51B8] tabular-nums">
            วันที่ {day}/{stage.days}
          </span>
          <button
            type="button"
            onClick={onToggleMute}
            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-xl border border-[#E2E8F2] bg-white text-[#5B6B83] cursor-pointer transition-colors hover:text-[#223047]"
            aria-label={muted ? 'เปิดเสียงเอฟเฟกต์' : 'ปิดเสียงเอฟเฟกต์'}
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Live Resource Meters — Pastel Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#F2DCBA] bg-[#FFF8EE] p-4">
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#A15C00]">
            <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
            <span>เงินคงเหลือ</span>
          </p>
          <p className="mt-1 font-mono text-2xl font-semibold text-[#223047] tabular-nums">
            ฿{money.toLocaleString()}
          </p>
        </div>

        <div className="rounded-2xl border border-[#CFDDFB] bg-[#F2F6FF] p-4">
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#2E51B8]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>เวลาวันนี้</span>
          </p>
          <p className="mt-1 font-mono text-2xl font-semibold text-[#223047] tabular-nums">
            {hoursLeft}
            <span className="text-sm font-normal text-[#5B6B83]">/{hoursMax} ชม.</span>
          </p>
        </div>

        <div
          className={`rounded-2xl border p-4 ${
            energyLow
              ? 'border-[#F3CBD2] bg-[#FDEEEF]'
              : 'border-[#C8ECDF] bg-[#EFFBF6]'
          }`}
        >
          <p
            className={`flex items-center gap-1.5 text-xs font-medium ${
              energyLow ? 'text-[#B2314C]' : 'text-[#117558]'
            }`}
          >
            <BatteryCharging className="h-3.5 w-3.5" aria-hidden="true" />
            <span>พลังงาน</span>
          </p>
          <p className="mt-1 font-mono text-2xl font-semibold text-[#223047] tabular-nums">
            {energy}%
          </p>
        </div>

        <div className="rounded-2xl border border-[#DDD2F7] bg-[#F6F2FF] p-4">
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#5A3EB2]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>คะแนน / เป้าหมาย</span>
          </p>
          <p className="mt-1 font-mono text-2xl font-semibold text-[#223047] tabular-nums">
            {score}
            <span className="text-sm font-normal text-[#5B6B83]">/{stage.targetScore}</span>
          </p>
        </div>
      </div>

      {/* Main Play Area + Side Progress */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <section className="overflow-hidden rounded-3xl border border-[#E2E8F2] bg-white lg:col-span-8">
          {/* Thin Target Progress Bar */}
          <div className="h-1.5 w-full bg-[#EDF1F7]" aria-hidden="true">
            <div
              className="h-full bg-[#3C64D8] origin-left transition-transform duration-300 ease-out"
              style={{ transform: `scaleX(${scorePct / 100})` }}
            />
          </div>

          <div className="p-5 sm:p-8">
            {energyLow && (
              <div className="mb-5 rounded-2xl border border-[#F3CBD2] bg-[#FDEEEF] px-4 py-3 text-xs font-medium text-[#B2314C]">
                พลังงานเหลือน้อยแล้ว! ลองเลือกกิจกรรมพักผ่อนหรือทานอาหารเพื่อฟื้นพลังให้พร้อมสำหรับวันต่อไป
              </div>
            )}

            {/* PHASE 1: Daily Mission Decision */}
            {(dayPhase === 'MISSION' || dayPhase === 'MISSION_RESULT') && (
              <div className="animate-soft-pop">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5B6B83]">
                  <span className="font-medium text-[#2E51B8]">ภารกิจวางแผนประจำวัน</span>
                  <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                  <span>หมวด{currentMission.category}</span>
                </div>

                <h2 className="mt-2 font-display text-2xl font-semibold text-[#223047] sm:text-3xl">
                  {currentMission.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5B6B83] sm:text-base">
                  {currentMission.prompt}
                </p>

                {dayPhase === 'MISSION' && (
                  <div className="mt-6 space-y-3">
                    {currentMission.choices.map((choice) => {
                      const needMoney = choice.moneyDelta < 0 ? Math.abs(choice.moneyDelta) : 0;
                      const needHours = choice.hoursDelta < 0 ? Math.abs(choice.hoursDelta) : 0;
                      const cantAffordMoney = money < needMoney;
                      const cantAffordHours = hoursLeft < needHours;
                      const disabled = cantAffordMoney || cantAffordHours;

                      return (
                        <button
                          key={choice.id}
                          type="button"
                          onClick={() => onChooseMission(choice)}
                          disabled={disabled}
                          className="group flex w-full flex-col justify-between gap-3 rounded-2xl border border-[#E2E8F2] bg-[#FAFBFD] p-4 text-left transition-all duration-150 cursor-pointer hover:border-[#3C64D8]/50 hover:bg-[#F2F6FF] disabled:cursor-not-allowed disabled:opacity-55 sm:flex-row sm:items-center sm:p-5"
                        >
                          <div className="min-w-0">
                            <p className="font-medium text-[#223047] group-hover:text-[#2E51B8]">
                              {choice.label}
                            </p>
                            <p className="mt-0.5 text-xs text-[#5B6B83]">{choice.detail}</p>
                            {disabled && (
                              <p className="mt-1.5 text-xs font-medium text-[#B2314C]">
                                {cantAffordMoney ? 'เงินไม่พอสำหรับตัวเลือกนี้' : 'เวลาวันนี้ไม่พอ'}
                              </p>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono shrink-0 tabular-nums sm:justify-end">
                            {choice.moneyDelta !== 0 && (
                              <span
                                className={
                                  choice.moneyDelta > 0 ? 'text-[#117558]' : 'text-[#A15C00]'
                                }
                              >
                                {choice.moneyDelta > 0 ? `+฿${choice.moneyDelta}` : `-฿${Math.abs(choice.moneyDelta)}`}
                              </span>
                            )}
                            {choice.hoursDelta !== 0 && (
                              <span className="text-[#2E51B8]">
                                {formatDelta(choice.hoursDelta, ' ชม.')}
                              </span>
                            )}
                            {choice.energyDelta !== 0 && (
                              <span
                                className={
                                  choice.energyDelta > 0 ? 'text-[#117558]' : 'text-[#B2314C]'
                                }
                              >
                                พลัง {choice.energyDelta > 0 ? `+${choice.energyDelta}%` : `${choice.energyDelta}%`}
                              </span>
                            )}
                            <span className="text-[#5A3EB2]">+{choice.scoreDelta} คะแนน</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {dayPhase === 'MISSION_RESULT' && selectedChoice && (
                  <div className="animate-soft-pop mt-6 rounded-2xl border border-[#C8ECDF] bg-[#EFFBF6] p-5 sm:p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#117558]" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-[#117558]">
                          คุณเลือก: {selectedChoice.label}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#223047]">
                          {selectedChoice.outcome}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#C8ECDF] pt-4 font-mono text-xs text-[#223047] tabular-nums">
                      <span>คะแนน +{selectedChoice.scoreDelta}</span>
                      <span className="text-[#A15C00]">เหรียญ +{selectedChoice.coinsDelta}</span>
                      {selectedChoice.moneyDelta !== 0 && (
                        <span>
                          เงิน {selectedChoice.moneyDelta > 0 ? `+฿${selectedChoice.moneyDelta}` : `-฿${Math.abs(selectedChoice.moneyDelta)}`}
                        </span>
                      )}
                      {selectedChoice.energyDelta !== 0 && (
                        <span>
                          พลัง {selectedChoice.energyDelta > 0 ? `+${selectedChoice.energyDelta}%` : `${selectedChoice.energyDelta}%`}
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex justify-end">
                      <button
                        type="button"
                        onClick={onGoToQuiz}
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#3C64D8] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer transition-colors hover:bg-[#2E51B8]"
                      >
                        <span>ทำควิซความรู้ประจำวัน</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* PHASE 2: Daily University Knowledge Quiz */}
            {(dayPhase === 'QUIZ' || dayPhase === 'QUIZ_RESULT') && (
              <div className="animate-soft-pop">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5B6B83]">
                  <span className="inline-flex items-center gap-1 font-medium text-[#5A3EB2]">
                    <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    ควิซความรู้มหาวิทยาลัย
                  </span>
                  <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                  <span>หมวด{currentQuiz.category}</span>
                  {hasQuizBonus && (
                    <>
                      <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                      <span className="text-[#117558]">โบนัสสมุดสรุป +{quizCorrectBonus} คะแนน</span>
                    </>
                  )}
                </div>

                <h2 className="mt-2 font-display text-xl font-semibold leading-snug text-[#223047] sm:text-2xl">
                  {currentQuiz.question}
                </h2>

                <div className="mt-6 space-y-3">
                  {currentQuiz.options.map((opt, idx) => {
                    const isPicked = selectedQuizIdx === idx;
                    const isCorrect = idx === currentQuiz.answerIndex;
                    const showResult = dayPhase === 'QUIZ_RESULT';

                    let style =
                      'border-[#E2E8F2] bg-[#FAFBFD] text-[#223047] hover:border-[#3C64D8]/50 hover:bg-[#F2F6FF]';
                    if (showResult && isCorrect) {
                      style = 'border-[#117558]/50 bg-[#EFFBF6] text-[#0D5A44]';
                    } else if (showResult && isPicked && !isCorrect) {
                      style = 'border-[#B2314C]/45 bg-[#FDEEEF] text-[#8E223A]';
                    } else if (showResult) {
                      style = 'border-[#EDF1F7] bg-[#F8FAFC] text-[#7F8EA3]';
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => onAnswerQuiz(idx)}
                        disabled={showResult}
                        className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer disabled:cursor-default sm:px-5 ${style}`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-xs opacity-70">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          <span>{opt}</span>
                        </span>
                        {showResult && isCorrect && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#117558]" aria-hidden="true" />
                        )}
                        {showResult && isPicked && !isCorrect && (
                          <XCircle className="h-4 w-4 shrink-0 text-[#B2314C]" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {dayPhase === 'QUIZ_RESULT' && selectedQuizIdx !== null && (
                  <div className="animate-soft-pop mt-6 rounded-2xl border border-[#E2E8F2] bg-[#F6F8FC] p-5">
                    <p
                      className={`text-sm font-semibold ${
                        selectedQuizIdx === currentQuiz.answerIndex
                          ? 'text-[#117558]'
                          : 'text-[#B2314C]'
                      }`}
                    >
                      {selectedQuizIdx === currentQuiz.answerIndex
                        ? `ตอบถูก! +${25 + quizCorrectBonus} คะแนน และ +10 เหรียญ`
                        : 'ตอบยังไม่ถูก แต่ได้เรียนรู้เพิ่ม (+5 คะแนน และ +2 เหรียญ)'}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5B6B83]">
                      {currentQuiz.explanation}
                    </p>

                    <div className="mt-5 flex justify-end">
                      <button
                        type="button"
                        onClick={onAdvanceDay}
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#3C64D8] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer transition-colors hover:bg-[#2E51B8]"
                      >
                        <span>{isLastDay ? 'ดูผลสรุปเมื่อจบด่าน' : `ไปวันที่ ${day + 1}`}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Side Column: Session Log & Active Perks */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-3xl border border-[#E2E8F2] bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[#223047]">เหรียญรอบนี้</p>
              <span className="inline-flex items-center gap-1 font-mono text-base font-semibold text-[#A15C00] tabular-nums">
                <Coins className="h-4 w-4" aria-hidden="true" />+{sessionCoins}
              </span>
            </div>

            <div className="mt-4 border-t border-[#EDF1F7] pt-4">
              <p className="text-xs font-medium text-[#5B6B83]">บันทึกการเดินทาง</p>
              {logs.length === 0 ? (
                <p className="mt-2 text-xs text-[#7F8EA3]">
                  เลือกภารกิจและตอบควิซในแต่ละวันเพื่อบันทึกความคืบหน้า
                </p>
              ) : (
                <ol className="mt-3 space-y-2.5">
                  {logs.map((log) => (
                    <li
                      key={`day-${log.day}`}
                      className="flex items-start justify-between gap-2 border-b border-[#F2F5FA] pb-2 text-xs last:border-b-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[#223047] truncate">
                          วันที่ {log.day}: {log.missionTitle}
                        </p>
                        <p className="text-[#5B6B83] truncate">
                          ควิซ: {log.quizCorrect ? 'ตอบถูก' : 'พลาดไปนิด'}
                        </p>
                      </div>
                      <span className="font-mono font-medium text-[#5A3EB2] shrink-0 tabular-nums">
                        +{log.scoreGain}
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-[#E2E8F2] bg-white p-5">
            <p className="text-xs font-semibold text-[#223047]">ไอเทมที่ใช้งานอยู่</p>
            {ownedPerkIds.length === 0 ? (
              <p className="mt-2 text-xs leading-relaxed text-[#7F8EA3]">
                ยังไม่มีไอเทม ลองสะสมเหรียญแล้วแวะไปแลกที่หน้าร้านค้าได้นะ
              </p>
            ) : (
              <ul className="mt-2.5 space-y-2">
                {SHOP_PERKS.filter((p) => ownedPerkIds.includes(p.id)).map((perk) => (
                  <li key={perk.id} className="text-xs">
                    <p className="font-medium text-[#223047]">{perk.title}</p>
                    <p className="text-[#117558]">{perk.effectText}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
