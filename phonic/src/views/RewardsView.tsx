import React, { useMemo, useState } from 'react';
import { Award, Lock, ShoppingBag, Trophy } from 'lucide-react';
import { LessonCard, ProgressBar } from '../components/ui';
import { AvatarRenderer } from '../components/characters/AvatarRenderer';
import { BADGES, FRIENDLY_COMPANIONS, SHOP_ITEMS, getRankTier } from '../gamification/rewards';
import { useApp } from '../store/AppContext';

export const RewardsView: React.FC = () => {
  const { activeProfile, buyShopItem } = useApp();
  const [tab, setTab] = useState<'badges' | 'podium' | 'shop'>('badges');

  const leaderboard = useMemo(() => {
    if (!activeProfile) return [];
    const me = {
      id: activeProfile.id,
      name: `${activeProfile.name} (You)`,
      coins: activeProfile.coins,
      xp: activeProfile.xp,
      delta: 18,
      avatar: activeProfile.avatar,
      isMe: true,
    };
    const others = FRIENDLY_COMPANIONS.map((c) => ({ ...c, isMe: false }));
    return [me, ...others].sort((a, b) => b.xp - a.xp);
  }, [activeProfile]);

  if (!activeProfile) return null;

  const rank = getRankTier(activeProfile.xp);

  return (
    <div className="space-y-5">
      <LessonCard className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <AvatarRenderer config={activeProfile.avatar} size={56} />
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                {rank.tier} Reader Level
              </div>
              <h1 className="font-display text-2xl font-bold text-[#14213D]">
                Reading Milestones &amp; Badges
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] px-3.5 py-2 text-xs font-bold text-[#14213D]">
              {activeProfile.coins} Coins
            </div>
            <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] px-3.5 py-2 text-xs font-bold text-[#0F766E]">
              {activeProfile.xp} XP
            </div>
          </div>
        </div>

        <ProgressBar
          value={rank.progressPct}
          label="Reader Rank Progression (Bronze → Silver → Gold → Platinum → Diamond)"
          sublabel={`${rank.tier} (${rank.progressPct}%)`}
        />
      </LessonCard>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('badges')}
          className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition ${
            tab === 'badges'
              ? 'border-[#0F766E] bg-[#0F766E] text-white'
              : 'border-[#E2DDD5] bg-white text-[#475569]'
          }`}
        >
          <Trophy className="h-4 w-4" /> Milestones ({activeProfile.earnedBadges.length}/{BADGES.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('podium')}
          className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition ${
            tab === 'podium'
              ? 'border-[#0F766E] bg-[#0F766E] text-white'
              : 'border-[#E2DDD5] bg-white text-[#475569]'
          }`}
        >
          <Award className="h-4 w-4" /> Study Group
        </button>
        <button
          type="button"
          onClick={() => setTab('shop')}
          className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition ${
            tab === 'shop'
              ? 'border-[#0F766E] bg-[#0F766E] text-white'
              : 'border-[#E2DDD5] bg-white text-[#475569]'
          }`}
        >
          <ShoppingBag className="h-4 w-4" /> Avatar Extras
        </button>
      </div>

      {tab === 'badges' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {BADGES.map((b) => {
            const unlocked = activeProfile.earnedBadges.includes(b.id);
            return (
              <div
                key={b.id}
                className={`rounded-2xl border p-4 flex items-center gap-3.5 transition ${
                  unlocked
                    ? 'border-[#BBF7D0] bg-[#F0FDF4]/60 text-[#14213D]'
                    : 'border-[#E2DDD5] bg-white opacity-70'
                }`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E2DDD5] bg-white text-2xl">
                  {unlocked ? b.emoji : <Lock className="h-5 w-5 text-[#64748B]" />}
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-[#14213D]">{b.name}</div>
                  <div className="text-xs text-[#475569]">{b.description}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'podium' && (
        <LessonCard className="space-y-2.5">
          {leaderboard.map((entry, idx) => (
            <div
              key={entry.id}
              className={`flex items-center justify-between rounded-xl border p-3 ${
                entry.isMe
                  ? 'border-[#0F766E] bg-[#F0FDFA]'
                  : 'border-[#E2DDD5] bg-[#FAF8F5]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-6 text-center font-display text-sm font-bold text-[#475569]">
                  #{idx + 1}
                </span>
                <AvatarRenderer config={entry.avatar} size={40} />
                <div>
                  <div className="font-display text-sm font-bold text-[#14213D]">{entry.name}</div>
                  <div className="text-xs text-[#475569]">
                    {entry.xp} XP • {entry.coins} coins
                  </div>
                </div>
              </div>
              <span className="rounded-lg border border-[#E2DDD5] bg-white px-2.5 py-1 text-xs font-bold text-[#0F766E]">
                +{entry.delta}
              </span>
            </div>
          ))}
        </LessonCard>
      )}

      {tab === 'shop' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SHOP_ITEMS.map((item) => {
            const owned = activeProfile.ownedShopItems.includes(item.id);
            const equipped = activeProfile.avatar[item.category] === item.value;
            const canAfford = activeProfile.coins >= item.price;

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-[#E2DDD5] bg-white p-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] text-xl">
                    {item.emoji}
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold text-[#14213D]">{item.name}</div>
                    <div className="text-xs text-[#475569] capitalize">{item.category}</div>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!owned && !canAfford}
                  onClick={() => buyShopItem(item.id, item.price, item.category, item.value)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                    equipped
                      ? 'border-[#15803D] bg-[#15803D] text-white'
                      : owned
                        ? 'border-[#0F766E] bg-[#0F766E] text-white'
                        : canAfford
                          ? 'border-[#CBD5E1] bg-[#FAF8F5] text-[#14213D] hover:border-[#0F766E]'
                          : 'border-[#E2DDD5] bg-[#F3EFE9] text-[#94A3B8] cursor-not-allowed'
                  }`}
                >
                  {equipped ? 'Equipped' : owned ? 'Equip' : `${item.price} Coins`}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
