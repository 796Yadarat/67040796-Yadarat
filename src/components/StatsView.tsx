import { useState } from 'react';
import { Award, CheckCircle2, RotateCcw } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/uniData';
import type { PlayerProfile } from '../types';

interface StatsViewProps {
  profile: PlayerProfile;
  onResetAll: () => void;
}

export function StatsView({ profile, onResetAll }: StatsViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <section className="mx-auto max-w-[960px] space-y-6">
      {/* Achievements */}
      <div className="rounded-3xl border border-[#E2E8F2] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-[#5B6B83]">เหรียญตราความสำเร็จ</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#223047]">
              ความสำเร็จ ({profile.achievementIds.length}/{ACHIEVEMENTS.length})
            </h2>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = profile.achievementIds.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`rounded-2xl border p-4 ${
                  unlocked
                    ? 'border-[#C8ECDF] bg-[#EFFBF6]'
                    : 'border-[#EDF1F7] bg-[#FAFBFD] opacity-75'
                }`}
              >
                <div className="flex items-center gap-2">
                  {unlocked ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#117558]" aria-hidden="true" />
                  ) : (
                    <Award className="h-4 w-4 shrink-0 text-[#9AA6B8]" aria-hidden="true" />
                  )}
                  <p className={`text-sm font-semibold ${unlocked ? 'text-[#0E5D46]' : 'text-[#5B6B83]'}`}>
                    {ach.title}
                  </p>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5B6B83]">
                  {ach.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Run History */}
      <div className="rounded-3xl border border-[#E2E8F2] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#EDF1F7] pb-4">
          <div>
            <p className="text-xs font-medium text-[#5B6B83]">บันทึกการเล่นในเครื่อง</p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#223047]">
              ประวัติรอบที่เล่น ({profile.history.length})
            </h3>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#E2E8F2] px-3 py-1.5 text-xs font-medium text-[#5B6B83] cursor-pointer transition-colors hover:bg-[#FDEEEF] hover:text-[#B2314C]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>รีเซ็ตความคืบหน้าทั้งหมด</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#B2314C]">ยืนยันล้างข้อมูลทั้งหมด?</span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="min-h-[36px] rounded-xl bg-[#B2314C] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
              >
                ยืนยัน
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[36px] rounded-xl border border-[#D4DEEE] px-3 py-1.5 text-xs font-medium text-[#5B6B83] cursor-pointer"
              >
                ยกเลิก
              </button>
            </div>
          )}
        </div>

        {profile.history.length === 0 ? (
          <p className="py-10 text-center text-sm text-[#7F8EA3]">
            ยังไม่มีประวัติการเล่น ลองเข้าเล่นด่านแรกเพื่อเริ่มสะสมสถิติกันเลย!
          </p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F2] text-xs text-[#5B6B83]">
                  <th className="py-2.5 pr-4">ด่าน</th>
                  <th className="py-2.5 pr-4">ผลลัพธ์</th>
                  <th className="py-2.5 pr-4 text-right">คะแนน</th>
                  <th className="py-2.5 pr-4 text-right">เงินเหลือ</th>
                  <th className="py-2.5 pr-4 text-right">ควิซ</th>
                  <th className="py-2.5 text-right">เหรียญ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF1F7]">
                {profile.history.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3 pr-4">
                      <p className="font-medium text-[#223047]">{item.stageTitle}</p>
                      <p className="text-[11px] text-[#7F8EA3]">{item.rankTitle}</p>
                    </td>
                    <td className="py-3 pr-4 text-xs">
                      <span className={item.passed ? 'text-[#117558] font-medium' : 'text-[#B2314C]'}>
                        {item.passed ? 'ผ่านด่าน' : 'ยังไม่ถึงเป้า'}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-xs font-semibold text-[#223047] tabular-nums">
                      {item.score}/{item.targetScore}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-xs text-[#5B6B83] tabular-nums">
                      ฿{item.endingMoney.toLocaleString()}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-xs text-[#5B6B83] tabular-nums">
                      {item.quizCorrect}/{item.quizTotal}
                    </td>
                    <td className="py-3 text-right font-mono text-xs font-semibold text-[#A15C00] tabular-nums">
                      +{item.coinsEarned}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
