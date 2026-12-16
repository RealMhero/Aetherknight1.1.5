import React, { useEffect, useState } from 'react';
import { CheckCircle2, Crown, Lock, ScrollText, ShieldCheck, Skull, Sparkles, Unlock } from 'lucide-react';
import { makeGearPieceItemId, PIECE_SLOT_LABEL_TH } from '../../game/inventory';
import type { CharacterClass, TransformQuestStatus } from '../../game/mapData';
import { getClassPrimaryWeaponSlot, type GearPieceSlot } from '../../game/progression';
import { ELF_CLASS_LOGO_URL, KNIGHT_CLASS_LOGO_URL, MAGE_CLASS_LOGO_URL } from '../../config/assetManifest';
import { BagItemIcon } from './BagItemIcon';
import { OrnateModalFrame } from './OrnateModalFrame';

export interface VillageChiefModalProps {
  characterClass: CharacterClass;
  playerLevel: number;
  transformUnlocked: boolean;
  questStatus: TransformQuestStatus;
  questKills: number;
  onClose: () => void;
  onAcceptQuest: () => { ok: boolean; message: string };
  onCompleteQuest: () => { ok: boolean; message: string };
}

const TARGET_KILLS = 50;

export const VillageChiefModal: React.FC<VillageChiefModalProps> = React.memo(
  ({
    characterClass,
    playerLevel,
    transformUnlocked,
    questStatus,
    questKills,
    onClose,
    onAcceptQuest,
    onCompleteQuest,
  }) => {
    const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

    useEffect(() => {
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.code === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          onClose();
        }
      };
      window.addEventListener('keydown', onKeyDown, true);
      return () => window.removeEventListener('keydown', onKeyDown, true);
    }, [onClose]);

    const classLabel =
      characterClass === 'mage'
        ? 'จอมเวทอสุนีบาต (Arcane Mage)'
        : characterClass === 'elf'
          ? 'เอลฟ์นักธนู (Elf Archer)'
          : 'อัศวินหลวงดาบคู่ (Royal Knight)';
    const classLogoUrl =
      characterClass === 'mage'
        ? MAGE_CLASS_LOGO_URL
        : characterClass === 'elf'
          ? ELF_CLASS_LOGO_URL
          : KNIGHT_CLASS_LOGO_URL;

    const weaponSlot = getClassPrimaryWeaponSlot(characterClass);
    const rewardPieces: GearPieceSlot[] = ['helm', 'armor', 'arms', 'boots', 'ring', 'neck', weaponSlot];
    const progressPct = Math.min(100, Math.round((Math.min(TARGET_KILLS, questKills) / TARGET_KILLS) * 100));
    const canAccept = !transformUnlocked && questStatus === 'not_started' && playerLevel >= 30;
    const canComplete = !transformUnlocked && questStatus === 'active' && questKills >= TARGET_KILLS;

    const handleAccept = () => {
      const res = onAcceptQuest();
      setFeedback({ ok: res.ok, text: res.message });
    };

    const handleComplete = () => {
      const res = onCompleteQuest();
      setFeedback({ ok: res.ok, text: res.message });
    };

    return (
      <div
        className="pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-2.5 sm:p-4"
        onPointerDown={(e) => {
          e.stopPropagation();
          if (e.target === e.currentTarget) onClose();
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="village-chief-heading"
      >
        <div
          className="w-[min(95vw,640px)] max-h-[92dvh]"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <OrnateModalFrame
            title="หัวหน้าหมู่บ้าน (ภารกิจปลดล็อคแปลงร่าง)"
            headingId="village-chief-heading"
            onClose={onClose}
            bodyClassName="max-h-[76dvh] overflow-y-auto"
          >
            <div className="space-y-3 px-1.5 py-1.5 text-xs text-amber-100">
              {/* Top NPC Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-400/40 bg-gradient-to-r from-stone-950 via-stone-900/95 to-amber-950/55 px-3 py-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-400/60 bg-amber-950/60 p-1">
                    <img src={classLogoUrl} alt={classLabel} className="h-full w-full object-contain" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <Crown className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                      <span className="font-display text-sm font-black text-amber-200">
                        เควสปลดล็อคพลังเทพเซราฟิม
                      </span>
                    </div>
                    <p className="text-[11px] text-amber-100/75">
                      สายอาชีพ: <span className="font-bold text-amber-200">{classLabel}</span> · Lv.{playerLevel}
                    </p>
                  </div>
                </div>

                <div
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-extrabold ${
                    transformUnlocked || questStatus === 'completed'
                      ? 'border-emerald-400/70 bg-emerald-950/80 text-emerald-200'
                      : questStatus === 'active'
                        ? 'border-sky-400/70 bg-sky-950/80 text-sky-200'
                        : 'border-amber-400/50 bg-stone-900/90 text-amber-200'
                  }`}
                >
                  {transformUnlocked || questStatus === 'completed' ? (
                    <>
                      <Unlock className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                      <span>ปลดล็อคแปลงร่างแล้ว</span>
                    </>
                  ) : questStatus === 'active' ? (
                    <>
                      <ScrollText className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                      <span>กำลังทำภารกิจ ({Math.min(TARGET_KILLS, questKills)}/{TARGET_KILLS})</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                      <span>แปลงร่างยังถูกล็อค (ต้อง Lv.30)</span>
                    </>
                  )}
                </div>
              </div>

              {/* Dialogue & Quest Objective */}
              <div className="rounded-xl border border-amber-500/35 bg-stone-950/85 p-3 space-y-2.5">
                <p className="text-[12px] leading-relaxed text-amber-100/90">
                  {transformUnlocked || questStatus === 'completed'
                    ? '“เจ้าผ่านบททดสอบแห่งป่าร้างวิญญาณได้อย่างสง่างาม พลังแห่งเทพเซราฟิมในกายเจ้าได้ตื่นขึ้นอย่างสมบูรณ์แล้ว!”'
                    : questStatus === 'active'
                      ? canComplete
                        ? '“ยอดเยี่ยมมาก! เจ้ากำจัดมอนสเตอร์ Lv.33 ครบ 50 ตัวแล้ว รีบรับรางวัลและปลดล็อคโหมดแปลงร่างของเจ้าได้เลย!”'
                        : '“จงมุ่งหน้าไปยัง ป่าร้างวิญญาณ แล้วกำจัดมอนสเตอร์ Lv.33 ให้ครบ 50 ตัว จากนั้นกลับมาพบข้าที่นี่”'
                      : playerLevel < 30
                        ? `“พลังแปลงร่างเซราฟิมยังถูกผนึกอยู่ เจ้าต้องฝึกฝนให้ถึง Lv.30 เสียก่อน (ปัจจุบัน Lv.${playerLevel}/30) แล้วค่อยกลับมาคุยรับภารกิจกับข้า”`
                        : '“ในที่สุดเจ้าก็ก้าวมาถึง Lv.30 แล้ว! ข้ามีภารกิจทดสอบสุดท้าย: จงไปกำจัดมอนสเตอร์ Lv.33 จำนวน 50 ตัว แล้วกลับมาส่งเควสเพื่อปลดล็อคโหมดแปลงร่าง”'}
                </p>

                {/* Objective Box */}
                <div className="rounded-lg border border-stone-700/80 bg-stone-900/90 p-2.5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 font-bold text-amber-200">
                      <Skull className="h-4 w-4 text-rose-400" aria-hidden="true" />
                      <span>เป้าหมาย: กำจัดมอนสเตอร์ Lv.33 (ป่าร้างวิญญาณ)</span>
                    </div>
                    <span className="font-display text-xs font-extrabold tabular-nums text-amber-300">
                      {questStatus === 'completed' || transformUnlocked
                        ? `${TARGET_KILLS} / ${TARGET_KILLS}`
                        : `${Math.min(TARGET_KILLS, questKills)} / ${TARGET_KILLS}`}{' '}
                      ตัว
                    </span>
                  </div>

                  <div className="h-2.5 w-full overflow-hidden rounded-full border border-stone-700 bg-black/80">
                    <div
                      className={`h-full transition-all duration-300 ${
                        transformUnlocked || questStatus === 'completed' || canComplete
                          ? 'bg-gradient-to-r from-emerald-500 to-amber-300'
                          : 'bg-gradient-to-r from-amber-600 to-amber-300'
                      }`}
                      style={{
                        width: `${transformUnlocked || questStatus === 'completed' ? 100 : progressPct}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Rewards Preview */}
              <div className="rounded-xl border border-amber-400/35 bg-stone-950/80 p-3 space-y-2.5">
                <div className="flex items-center gap-1.5 font-display text-xs font-extrabold text-amber-200">
                  <Sparkles className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  <span>รางวัลเมื่อสำเร็จภารกิจ</span>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div className="flex items-center gap-2.5 rounded-lg border border-sky-400/40 bg-sky-950/35 px-2.5 py-2">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-300/60 bg-sky-900/50">
                      <ShieldCheck className="h-5 w-5 text-sky-300" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-[11.5px] font-extrabold text-sky-200">ปลดล็อคโหมดแปลงร่าง</div>
                      <div className="text-[10px] text-sky-100/75">เปิดใช้งานปุ่มแปลงร่าง (R) ถาวร</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-lg border border-amber-400/40 bg-amber-950/35 px-2.5 py-2">
                    <div className="h-9 w-9 shrink-0 rounded-lg border border-amber-300/60 bg-stone-900/90 p-1">
                      <BagItemIcon
                        itemId="transform_scroll"
                        characterClass={characterClass}
                        className="h-full w-full"
                      />
                    </div>
                    <div>
                      <div className="text-[11.5px] font-extrabold text-amber-200">ใบคัมภีร์แปลงร่าง ×30</div>
                      <div className="text-[10px] text-amber-100/75">ใช้สำหรับแปลงร่างเทพเซราฟิม</div>
                    </div>
                  </div>
                </div>

                {/* Full Lv.30 +8 Gear Set */}
                <div className="rounded-lg border border-purple-400/35 bg-purple-950/20 p-2.5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold text-purple-200">
                      อุปกรณ์ Lv.30 ประจำอาชีพ ({classLabel}) ครบทุกส่วน +8
                    </span>
                    <span className="rounded border border-amber-300/60 bg-amber-950/80 px-1.5 py-0.5 text-[10px] font-black text-amber-200">
                      ทุกชิ้น +8
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-7">
                    {rewardPieces.map((piece) => (
                      <div
                        key={piece}
                        className="relative flex flex-col items-center gap-1 rounded-lg border border-purple-400/35 bg-stone-900/90 p-1.5"
                      >
                        <span className="absolute right-1 top-0.5 text-[9px] font-black text-amber-300">
                          +8
                        </span>
                        <div className="h-8 w-8">
                          <BagItemIcon
                            itemId={makeGearPieceItemId('lv30', piece)}
                            equippedSet="lv30"
                            characterClass={characterClass}
                            className="h-full w-full"
                          />
                        </div>
                        <span className="text-center text-[9.5px] font-bold leading-tight text-amber-100/90">
                          {PIECE_SLOT_LABEL_TH[piece]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Feedback Banner */}
              {feedback && (
                <div
                  className={`rounded-lg border px-3 py-2 text-[11.5px] font-bold ${
                    feedback.ok
                      ? 'border-emerald-400/60 bg-emerald-950/75 text-emerald-100'
                      : 'border-rose-400/60 bg-rose-950/75 text-rose-100'
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              {/* Action Footer */}
              <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                {transformUnlocked || questStatus === 'completed' ? (
                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/50 bg-emerald-950/60 px-4 py-2 text-xs font-extrabold text-emerald-200">
                    <CheckCircle2 className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                    <span>สำเร็จภารกิจแล้ว · พร้อมแปลงร่าง!</span>
                  </div>
                ) : questStatus === 'not_started' ? (
                  <button
                    type="button"
                    disabled={!canAccept}
                    onClick={handleAccept}
                    className={`knight-ornate-btn inline-flex items-center gap-1.5 rounded-lg px-5 py-2 text-xs font-extrabold ${
                      canAccept
                        ? 'knight-ornate-btn-active text-amber-100 hover:brightness-110'
                        : 'cursor-not-allowed opacity-55 text-stone-300'
                    }`}
                  >
                    <ScrollText className="h-4 w-4 text-amber-300" aria-hidden="true" />
                    <span>{playerLevel >= 30 ? 'รับภารกิจ' : `ต้องเลเวลครบ 30 (Lv.${playerLevel}/30)`}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!canComplete}
                    onClick={handleComplete}
                    className={`knight-ornate-btn inline-flex items-center gap-1.5 rounded-lg px-5 py-2 text-xs font-extrabold ${
                      canComplete
                        ? 'knight-ornate-btn-active text-amber-100 shadow-[0_0_20px_rgba(245,158,11,0.45)] hover:brightness-110'
                        : 'cursor-not-allowed opacity-60 text-stone-300'
                    }`}
                  >
                    <Sparkles className="h-4 w-4 text-amber-300" aria-hidden="true" />
                    <span>
                      {canComplete
                        ? 'ส่งเควส · ปลดล็อคแปลงร่าง & รับรางวัล'
                        : `กำลังล่า Lv.33 (${Math.min(TARGET_KILLS, questKills)}/${TARGET_KILLS})`}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="knight-ornate-btn rounded-lg px-4 py-2 text-xs font-bold text-amber-100/90 hover:brightness-110"
                >
                  ปิดหน้าต่าง
                </button>
              </div>
            </div>
          </OrnateModalFrame>
        </div>
      </div>
    );
  },
);

export default VillageChiefModal;
