import { BookOpen, Check, Clock, Coins, Coffee, CreditCard } from 'lucide-react';
import { SHOP_PERKS } from '../data/uniData';
import type { PlayerProfile, ShopPerk } from '../types';

interface ShopViewProps {
  profile: PlayerProfile;
  onBuyPerk: (perk: ShopPerk) => void;
}

const PERK_ICONS: Record<ShopPerk['id'], typeof CreditCard> = {
  canteen_card: CreditCard,
  tumbler: Coffee,
  planner: Clock,
  summary_book: BookOpen,
};

export function ShopView({ profile, onBuyPerk }: ShopViewProps) {
  return (
    <section className="mx-auto max-w-[960px] space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-3xl border border-[#E2E8F2] bg-white p-6 sm:p-8">
        <div>
          <p className="text-xs font-medium text-[#5B6B83]">ร้านค้าอุปกรณ์นักศึกษา</p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[#223047] sm:text-3xl">
            แลกเหรียญเป็นตัวช่วยถาวร
          </h2>
          <p className="mt-1.5 max-w-[52ch] text-sm text-[#5B6B83]">
            ไอเทมที่ซื้อแล้วจะเปิดใช้งานอัตโนมัติในทุกด่านและบันทึกไว้ในเบราว์เซอร์ของคุณตลอดไป
          </p>
        </div>

        <div className="rounded-2xl border border-[#F2DCBA] bg-[#FFF8EE] px-5 py-3">
          <p className="text-[11px] text-[#A15C00]">เหรียญคงเหลือ</p>
          <p className="inline-flex items-center gap-1.5 font-mono text-2xl font-semibold text-[#223047] tabular-nums">
            <Coins className="h-5 w-5 text-[#C27803]" aria-hidden="true" />
            {profile.totalCoins}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {SHOP_PERKS.map((perk) => {
          const Icon = PERK_ICONS[perk.id];
          const owned = profile.ownedPerkIds.includes(perk.id);
          const canAfford = !owned && profile.totalCoins >= perk.cost;

          return (
            <article
              key={perk.id}
              className="flex flex-col justify-between rounded-3xl border border-[#E2E8F2] bg-white p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EBF1FF] text-[#2E51B8]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  {owned && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#117558]">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      มีแล้ว
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold text-[#223047]">
                  {perk.title}
                </h3>
                <p className="mt-1 text-sm text-[#5B6B83]">{perk.description}</p>
                <p className="mt-3 text-xs font-semibold text-[#117558]">{perk.effectText}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#EDF1F7] pt-4">
                <span className="inline-flex items-center gap-1 font-mono text-base font-semibold text-[#A15C00] tabular-nums">
                  <Coins className="h-4 w-4" aria-hidden="true" />
                  {perk.cost}
                </span>

                <button
                  type="button"
                  onClick={() => onBuyPerk(perk)}
                  disabled={!canAfford}
                  className={`min-h-[42px] rounded-xl px-5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors disabled:cursor-not-allowed ${
                    owned
                      ? 'bg-[#E6F7F1] text-[#117558]'
                      : canAfford
                        ? 'bg-[#3C64D8] text-white hover:bg-[#2E51B8]'
                        : 'bg-[#EDF1F7] text-[#7F8EA3]'
                  }`}
                >
                  {owned ? 'ใช้งานอยู่' : canAfford ? 'แลกซื้อไอเทม' : 'เหรียญไม่พอ'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
