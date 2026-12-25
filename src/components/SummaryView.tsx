import { ArrowRight, Award, Coins, RotateCcw, Unlock } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/uniData';
import type { DayLogItem, StageDef } from '../types';

interface SummaryViewProps {
  stage: StageDef;
  nextStage: StageDef | null;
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
  onRetry: () => void;
  onNextStage: (stage: StageDef) => void;
  onBackHome: () => void;
}

export function SummaryView({
  stage,
  nextStage,
  passed,
  score,
  endingMoney,
  endingEnergy,
  quizCorrect,
  quizTotal,
  coinsEarned,
  bonusCoins,
  newlyUnlockedStageTitle,
  newlyUnlockedAchievements,
  rankTitle,
  logs,
  onRetry,
  onNextStage,
  onBackHome,
}: SummaryViewProps) {
  return (
    <section className="animate-soft-pop mx-auto max-w-[920px] space-y-6">
      <div className="overflow-hidden rounded-3xl border border-[#E2E8F2] bg-white">
        <div
          className={`px-6 py-8 sm:px-10 ${
            passed
              ? 'bg-gradient-to-br from-[#E6F7F1] via-[#F2F6FF] to-[#F6F2FF]'
              : 'bg-gradient-to-br from-[#FFF3E2] via-[#FDEEEF] to-[#F4F7FB]'
          }`}
        >
          <p className="text-xs font-semibold text-[#5B6B83]">
            สรุปผล{stage.title} · {passed ? 'ผ่านด่านสำเร็จ' : 'ยังไม่ถึงเป้าคะแนน'}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#223047] sm:text-4xl">
            {rankTitle}
          </h2>
          <p className="mt-2 text-sm text-[#5B6B83]">
            {passed
              ? 'เยี่ยมมาก! คุณบริหารเงิน เวลา และตอบคำถามชีวิตมหาลัยได้ลงตัวสุดๆ'
              : `ขาดอีกเพียง ${Math.max(0, stage.targetScore - score)} คะแนน ลองวางแผนใหม่หรือแวะอัปเกรดไอเทมที่ร้านค้าแล้วมาแก้มือกันนะ`}
          </p>
        </div>

        {/* Summary Stat Row */}
        <div className="grid grid-cols-2 divide-x divide-y divide-[#E2E8F2] border-t border-[#E2E8F2] sm:grid-cols-4 sm:divide-y-0">
          <div className="p-5">
            <p className="text-xs text-[#5B6B83]">คะแนนรวม</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-[#2E51B8] tabular-nums">
              {score}
              <span className="text-xs font-normal text-[#7F8EA3]">/{stage.targetScore}</span>
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-[#5B6B83]">เงินคงเหลือ</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-[#223047] tabular-nums">
              ฿{endingMoney.toLocaleString()}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-[#5B6B83]">ตอบควิซถูก</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-[#117558] tabular-nums">
              {quizCorrect}/{quizTotal}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-[#5B6B83]">เหรียญที่ได้รับ</p>
            <p className="mt-1 inline-flex items-center gap-1 font-mono text-2xl font-semibold text-[#A15C00] tabular-nums">
              <Coins className="h-5 w-5" aria-hidden="true" />+{coinsEarned + bonusCoins}
            </p>
            {bonusCoins > 0 && (
              <p className="text-[11px] text-[#A15C00] tabular-nums">รวมโบนัสผ่านด่าน +{bonusCoins}</p>
            )}
          </div>
        </div>

        {/* Rewards & Unlocks Notice */}
        {(newlyUnlockedStageTitle || newlyUnlockedAchievements.length > 0) && (
          <div className="space-y-3 border-t border-[#E2E8F2] bg-[#FAFBFD] px-6 py-5 sm:px-10">
            {newlyUnlockedStageTitle && (
              <p className="flex items-center gap-2 text-sm font-semibold text-[#117558]">
                <Unlock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>ปลดล็อกด่านใหม่แล้ว: {newlyUnlockedStageTitle}</span>
              </p>
            )}

            {newlyUnlockedAchievements.length > 0 && (
              <div className="space-y-1.5">
                <p className="flex items-center gap-2 text-xs font-semibold text-[#5A3EB2]">
                  <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>ปลดล็อกรางวัลความสำเร็จใหม่</span>
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#223047]">
                  {newlyUnlockedAchievements.map((id) => {
                    const def = ACHIEVEMENTS.find((a) => a.id === id);
                    return def ? <span key={id}>• {def.title}</span> : null;
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Day-by-Day Recap */}
        <div className="border-t border-[#E2E8F2] p-6 sm:p-10">
          <h3 className="text-sm font-semibold text-[#223047]">
            สรุปแต่ละวัน (พลังงานคงเหลือ {endingEnergy}%)
          </h3>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F2] text-xs text-[#5B6B83]">
                  <th className="py-2 pr-4">วัน</th>
                  <th className="py-2 pr-4">ภารกิจ &amp; การตัดสินใจ</th>
                  <th className="py-2 pr-4">ควิซ</th>
                  <th className="py-2 pr-4 text-right">เงินสิ้นวัน</th>
                  <th className="py-2 text-right">คะแนนที่ได้</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF1F7]">
                {logs.map((log) => (
                  <tr key={log.day}>
                    <td className="py-3 pr-4 font-mono text-xs text-[#5B6B83] tabular-nums">
                      วันที่ {log.day}
                    </td>
                    <td className="py-3 pr-4">
                      <p className="font-medium text-[#223047]">{log.missionTitle}</p>
                      <p className="text-xs text-[#5B6B83]">{log.choiceLabel}</p>
                    </td>
                    <td className="py-3 pr-4 text-xs">
                      <span className={log.quizCorrect ? 'text-[#117558]' : 'text-[#B2314C]'}>
                        {log.quizCorrect ? 'ตอบถูก' : 'ยังไม่ถูก'}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-xs text-[#223047] tabular-nums">
                      ฿{log.moneyEnd.toLocaleString()}
                    </td>
                    <td className="py-3 text-right font-mono text-xs font-semibold text-[#5A3EB2] tabular-nums">
                      +{log.scoreGain}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="min-h-[46px] rounded-2xl border border-[#D4DEEE] bg-white px-5 py-2.5 text-sm font-semibold text-[#223047] cursor-pointer transition-colors hover:bg-[#F4F7FB]"
            >
              กลับหน้าด่าน
            </button>

            <button
              type="button"
              onClick={onRetry}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl border border-[#CFDDFB] bg-[#EBF1FF] px-5 py-2.5 text-sm font-semibold text-[#2E51B8] cursor-pointer transition-colors hover:bg-[#DCE7FF]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>เล่นด่านนี้อีกครั้ง</span>
            </button>

            {passed && nextStage && (
              <button
                type="button"
                onClick={() => onNextStage(nextStage)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#3C64D8] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer transition-colors hover:bg-[#2E51B8]"
              >
                <span>ไป {nextStage.title}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
