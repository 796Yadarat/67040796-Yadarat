import { ArrowRight, Coins, Lock, Play, Sparkles, Trophy, Unlock } from 'lucide-react';
import { ACHIEVEMENTS, HERO_CAMPUS_IMAGE, STAGES } from '../data/uniData';
import type { PlayerProfile, StageDef } from '../types';

interface HomeViewProps {
  profile: PlayerProfile;
  onStartStage: (stage: StageDef) => void;
  onUnlockStage: (stage: StageDef) => void;
  onGoShop: () => void;
}

export function HomeView({ profile, onStartStage, onUnlockStage, onGoShop }: HomeViewProps) {
  const nextPlayableStage =
    [...STAGES]
      .reverse()
      .find((s) => profile.unlockedStageIds.includes(s.id)) || STAGES[0];

  return (
    <div className="space-y-8">
      {/* Pastel Hero Banner */}
      <section className="overflow-hidden rounded-3xl border border-[#E2E8F2] bg-white">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <div>
              <p className="text-xs font-medium text-[#5B6B83]">
                เกมจำลองชีวิตนักศึกษา · เล่นได้ทันทีในเบราว์เซอร์
              </p>
              <h1 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight text-[#223047] text-balance sm:text-4xl">
                วางแผนชีวิตมหาลัยให้สนุก คุ้มงบ และได้เกรดปัง
              </h1>
              <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-[#5B6B83] sm:text-base">
                สวมบทนักศึกษาทำภารกิจประจำวัน เลือกวิธีใช้เงินและเวลา ตอบคำถามความรู้รอบรั้วมหาลัย สะสมเหรียญเพื่อปลดล็อกด่านและไอเทมสุดน่ารัก
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onStartStage(nextPlayableStage)}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[#3C64D8] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#2E51B8] active:scale-[0.99]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>เล่น {nextPlayableStage.title}</span>
              </button>

              <button
                type="button"
                onClick={onGoShop}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border border-[#D4DEEE] bg-[#F8FAFE] px-5 py-3 text-sm font-semibold text-[#223047] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#EBF1FF]"
              >
                <Sparkles className="h-4 w-4 text-[#5A3EB2]" aria-hidden="true" />
                <span>ร้านค้าไอเทม</span>
              </button>
            </div>
          </div>

          <div className="relative min-h-[220px] bg-[#EBF1FF] lg:col-span-6">
            <img
              src={HERO_CAMPUS_IMAGE}
              alt="ภาพประกอบสนามหญ้าและห้องสมุดมหาวิทยาลัยโทนสีพาสเทลสดใส"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover lg:absolute lg:inset-0"
            />
          </div>
        </div>

        {/* Clean 3-Stat Progress Strip */}
        <div className="grid grid-cols-3 divide-x divide-[#E2E8F2] border-t border-[#E2E8F2] bg-[#FAFBFD]">
          <div className="px-4 py-4 sm:px-8">
            <p className="flex items-center gap-1.5 text-xs text-[#5B6B83]">
              <Coins className="h-3.5 w-3.5 text-[#C27803]" aria-hidden="true" />
              <span>เหรียญสะสม</span>
            </p>
            <p className="mt-1 font-mono text-xl font-semibold text-[#223047] tabular-nums sm:text-2xl">
              {profile.totalCoins}
            </p>
          </div>
          <div className="px-4 py-4 sm:px-8">
            <p className="flex items-center gap-1.5 text-xs text-[#5B6B83]">
              <Unlock className="h-3.5 w-3.5 text-[#117558]" aria-hidden="true" />
              <span>ด่านที่ปลดล็อก</span>
            </p>
            <p className="mt-1 font-mono text-xl font-semibold text-[#223047] tabular-nums sm:text-2xl">
              {profile.unlockedStageIds.length}/{STAGES.length}
            </p>
          </div>
          <div className="px-4 py-4 sm:px-8">
            <p className="flex items-center gap-1.5 text-xs text-[#5B6B83]">
              <Trophy className="h-3.5 w-3.5 text-[#5A3EB2]" aria-hidden="true" />
              <span>ความสำเร็จ</span>
            </p>
            <p className="mt-1 font-mono text-xl font-semibold text-[#223047] tabular-nums sm:text-2xl">
              {profile.achievementIds.length}/{ACHIEVEMENTS.length}
            </p>
          </div>
        </div>
      </section>

      {/* 4 Unlockable Stages Grid */}
      <section aria-labelledby="stages-heading">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 id="stages-heading" className="font-display text-2xl font-semibold text-[#223047]">
            เลือกด่านชีวิตนักศึกษา
          </h2>
          <p className="text-xs text-[#5B6B83]">
            ผ่านด่านก่อนหน้าหรือใช้เหรียญสะสมเพื่อปลดล็อก
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {STAGES.map((stage) => {
            const isUnlocked = profile.unlockedStageIds.includes(stage.id);
            const best = profile.stageBestScores[stage.id];
            const canBuyUnlock = !isUnlocked && profile.totalCoins >= stage.unlockCoins;

            return (
              <article
                key={stage.id}
                className={`flex flex-col overflow-hidden rounded-3xl border bg-white transition-transform duration-150 ${
                  isUnlocked
                    ? 'border-[#E2E8F2] hover:-translate-y-0.5'
                    : 'border-[#E2E8F2]/80 opacity-95'
                }`}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EFF3FA]">
                  <img
                    src={stage.image}
                    alt={`ภาพประกอบ${stage.title}`}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover ${!isUnlocked ? 'grayscale-[35%] opacity-85' : ''}`}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={`font-medium ${stage.accentText}`}>{stage.subtitle}</span>
                      <span className="font-mono text-[#5B6B83] tabular-nums">
                        {stage.days} วัน · เป้า {stage.targetScore} pts
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-display text-xl font-semibold text-[#223047]">
                      {stage.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5B6B83]">
                      {stage.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5B6B83] tabular-nums">
                      <span>งบเริ่มต้น ฿{stage.startMoney.toLocaleString()}</span>
                      <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                      <span>{stage.hoursPerDay} ชม./วัน</span>
                      <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                      <span className="text-[#A15C00]">รางวัล +{stage.rewardCoins} เหรียญ</span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#EDF1F7] pt-4">
                    <div className="text-xs text-[#5B6B83] tabular-nums">
                      {isUnlocked ? (
                        best !== undefined ? (
                          <span>คะแนนสูงสุด: <strong className="font-mono text-[#223047]">{best}</strong></span>
                        ) : (
                          <span>พร้อมเริ่มเล่นได้เลย</span>
                        )
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[#7F8EA3]">
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>ผ่านด่าน {stage.requireStageId} หรือใช้ {stage.unlockCoins} เหรียญ</span>
                        </span>
                      )}
                    </div>

                    {isUnlocked ? (
                      <button
                        type="button"
                        onClick={() => onStartStage(stage)}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#3C64D8] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#2E51B8]"
                      >
                        <span>เริ่มด่าน</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onUnlockStage(stage)}
                        disabled={!canBuyUnlock}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#F0D3A1] bg-[#FFF3E2] px-4 py-2 text-xs font-semibold text-[#A15C00] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#FFE9C7] disabled:cursor-not-allowed disabled:opacity-55"
                      >
                        <Coins className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>ปลดล็อก {stage.unlockCoins}</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
