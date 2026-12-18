export interface AssassinVfxBudget {
  particleMult: number;
  boltCountMult: number;
  ribbonSegments: number;
  maxAfterimages: number;
  allowPointLights: boolean;
  maxClawStreaks: number;
}

export interface AssassinClawComboStepDef {
  step: number;
  duration: number;
  impactNorm: number;
  lungeSpeed: number;
  damageMult: number;
  cameraShake: number;
  description: string;
  scratchColors?: number[];
  scratchCount?: number;
  bloodSparks?: number;
  shockwaveRadius?: number;
  trailingShadowWolf?: boolean;
  sfxCue: string;
}

export interface AssassinSkillDef {
  id: string;
  slotIndex: number;
  sheetIndex: number;
  level: number;
  name: string;
  nameTh: string;
  descTh: string;
  goldCost: number;
  castTime: number;
  cooldown: number;
  damageScale: number;
  range: number;
  aoeRadius: number;
  dashDuration?: number;
  dashSpeed?: number;
  hitCount?: number;
  afterimageCount?: number;
  hitStopSec: number;
  cameraShake: number;
  stunSec: number;
  pullStrength?: number;
  buffDurationSec?: number;
  atkBuffPct?: number;
  speedBuffPct?: number;
  vfxPreset: string;
  form?: 'human' | 'wolf';
  phases: {
    anticipationEnd: number;
    activeEnd: number;
    recoveryEnd: number;
  };
  sfxCue: string;
}

export declare const ASSASSIN_QUALITY_BUDGETS: Record<'low' | 'medium' | 'high', AssassinVfxBudget>;
export declare function getAssassinVfxBudget(quality?: 'low' | 'medium' | 'high'): AssassinVfxBudget;
export declare const ASSASSIN_THEME_COLORS: Record<string, number>;
export declare const ASSASSIN_WOLF_CLAW_COMBO: AssassinClawComboStepDef[];
export declare const ASSASSIN_HUMAN_SKILLS: AssassinSkillDef[];
export declare const ASSASSIN_WOLF_SKILLS: AssassinSkillDef[];
export declare const ASSASSIN_ALL_SKILLS: AssassinSkillDef[];
export declare const ASSASSIN_SKILLS_BY_ID: Record<string, AssassinSkillDef>;
export declare function getAssassinSkillDef(skillId: string): AssassinSkillDef | null;
