import type { CombatClass } from './combat-class';

export interface ClassAbility {
    key: string;
    quickSlot: number;
}

export interface ClassBalance {
    hpMultiplier: number;
    mpMultiplier: number;
    damageTakenMultiplier: number;
    damageDealtMultiplier: number;
    defenseMultiplier: number;
    speedMultiplier: number;
    rangedDamageMultiplier?: number;
    magicDamageMultiplier?: number;
    criticalBonus?: number;
}

export interface ClassStatProfile {
    hitPoints: 'low' | 'medium' | 'high';
    mana: 'low' | 'medium' | 'high';
    physicalAttack: 'low' | 'medium' | 'high';
    magicalAttack: 'low' | 'medium' | 'high';
    physicalDefense: 'low' | 'medium' | 'high';
    magicalDefense: 'low' | 'medium' | 'high';
    critical: 'low' | 'medium' | 'high';
    evasion: 'low' | 'medium' | 'high';
}

export interface ClassGrowthProfile {
    hitPoints: 'low' | 'medium' | 'high';
    mana: 'low' | 'medium' | 'high';
    physicalAttack: 'low' | 'medium' | 'high';
    magicalAttack: 'low' | 'medium' | 'high';
    physicalDefense: 'low' | 'medium' | 'high';
    magicalDefense: 'low' | 'medium' | 'high';
    critical: 'low' | 'medium' | 'high';
    evasion: 'low' | 'medium' | 'high';
}

export interface ClassSkillProgression {
    level: number;
    description: string;
}

export interface ClassEquipmentSet {
    weapon: string;
    chestplate: string;
    arrows?: {
        key: string;
        count: number;
    };
}

export interface ClassEquipmentTier extends ClassEquipmentSet {
    level: number;
}

export const MaxSupportedClassAbilityLevel = 4;

export const StartingClassAbilities: Record<CombatClass, ClassAbility[]> = {
    warrior: [
        { key: 'intimidate', quickSlot: 0 },
        { key: 'thickskin', quickSlot: 1 }
    ],
    mage: [
        { key: 'secretcalling', quickSlot: 0 },
        { key: 'thickskin', quickSlot: 1 }
    ],
    archer: [
        { key: 'hotshot', quickSlot: 0 },
        { key: 'run', quickSlot: 1 }
    ]
};

export const ClassBalance: Record<CombatClass, ClassBalance> = {
    warrior: {
        hpMultiplier: 1.3,
        mpMultiplier: 1,
        damageTakenMultiplier: 0.8,
        damageDealtMultiplier: 0.95,
        defenseMultiplier: 1.15,
        speedMultiplier: 0.95
    },
    mage: {
        hpMultiplier: 0.75,
        mpMultiplier: 1.25,
        damageTakenMultiplier: 1.2,
        damageDealtMultiplier: 1,
        defenseMultiplier: 0.85,
        speedMultiplier: 1,
        magicDamageMultiplier: 1.2
    },
    archer: {
        hpMultiplier: 1,
        mpMultiplier: 1,
        damageTakenMultiplier: 1,
        damageDealtMultiplier: 1.05,
        defenseMultiplier: 0.95,
        speedMultiplier: 1.1,
        rangedDamageMultiplier: 1.15,
        criticalBonus: 0.05
    }
};

export const ClassBaseStats: Record<CombatClass, ClassStatProfile> = {
    warrior: {
        hitPoints: 'high',
        mana: 'low',
        physicalAttack: 'medium',
        magicalAttack: 'low',
        physicalDefense: 'high',
        magicalDefense: 'medium',
        critical: 'low',
        evasion: 'low'
    },
    mage: {
        hitPoints: 'low',
        mana: 'high',
        physicalAttack: 'low',
        magicalAttack: 'high',
        physicalDefense: 'low',
        magicalDefense: 'high',
        critical: 'low',
        evasion: 'medium'
    },
    archer: {
        hitPoints: 'medium',
        mana: 'medium',
        physicalAttack: 'high',
        magicalAttack: 'low',
        physicalDefense: 'medium',
        magicalDefense: 'medium',
        critical: 'high',
        evasion: 'high'
    }
};

export const ClassGrowth: Record<CombatClass, ClassGrowthProfile> = {
    warrior: {
        hitPoints: 'high',
        mana: 'low',
        physicalAttack: 'medium',
        magicalAttack: 'low',
        physicalDefense: 'high',
        magicalDefense: 'medium',
        critical: 'low',
        evasion: 'low'
    },
    mage: {
        hitPoints: 'low',
        mana: 'high',
        physicalAttack: 'low',
        magicalAttack: 'high',
        physicalDefense: 'low',
        magicalDefense: 'high',
        critical: 'low',
        evasion: 'medium'
    },
    archer: {
        hitPoints: 'medium',
        mana: 'medium',
        physicalAttack: 'high',
        magicalAttack: 'low',
        physicalDefense: 'medium',
        magicalDefense: 'medium',
        critical: 'high',
        evasion: 'high'
    }
};

export const ClassSkillProgression: Record<CombatClass, ClassSkillProgression[]> = {
    warrior: [
        { level: 1, description: 'Basic melee offense and tank defense.' },
        { level: 10, description: 'Prepare Power Strike.' },
        { level: 20, description: 'Improve primary melee skill.' },
        { level: 30, description: 'Prepare Taunt or Charge.' },
        { level: 40, description: 'Prepare heavy melee burst.' },
        { level: 50, description: 'Improve warrior passive identity.' }
    ],
    mage: [
        { level: 1, description: 'Basic magic offense and temporary defense.' },
        { level: 10, description: 'Prepare Fireball.' },
        { level: 20, description: 'Improve primary magic skill.' },
        { level: 30, description: 'Prepare Frost control.' },
        { level: 40, description: 'Prepare Mana Shield or high magic burst.' },
        { level: 50, description: 'Improve mage passive identity.' }
    ],
    archer: [
        { level: 1, description: 'Basic ranged offense and mobility.' },
        { level: 10, description: 'Prepare Power Shot.' },
        { level: 20, description: 'Improve primary ranged skill.' },
        { level: 30, description: 'Prepare Slow Arrow or Backstep.' },
        { level: 40, description: 'Prepare Multi Shot.' },
        { level: 50, description: 'Improve archer passive identity.' }
    ]
};

export const ClassPassives: Record<CombatClass, string[]> = {
    warrior: ['Heavy Armor Mastery', 'Vitality', 'Melee Training', 'Shield Defense'],
    mage: ['Robe Mastery', 'Mana Control', 'Spell Power', 'Magic Recovery'],
    archer: ['Bow Mastery', 'Critical Eye', 'Light Armor Mastery', 'Hunter Movement']
};

export const ClassEquipmentTiers: Record<CombatClass, ClassEquipmentTier[]> = {
    warrior: [
        {
            level: 1,
            weapon: 'coppersword',
            chestplate: 'copperchestplate'
        },
        {
            level: 10,
            weapon: 'ironsword',
            chestplate: 'ironchestplate'
        },
        {
            level: 20,
            weapon: 'goldsword',
            chestplate: 'goldchestplate'
        }
    ],
    mage: [
        {
            level: 1,
            weapon: 'aquastaff',
            chestplate: 'bluemysticchest'
        },
        {
            level: 10,
            weapon: 'lightningstaff',
            chestplate: 'greenmysticchest'
        },
        {
            level: 20,
            weapon: 'naturestaff',
            chestplate: 'greenmysticchest'
        }
    ],
    archer: [
        {
            level: 1,
            weapon: 'woodenbow',
            chestplate: 'leatherchest',
            arrows: {
                key: 'arrow',
                count: 500
            }
        },
        {
            level: 10,
            weapon: 'bowbamboo',
            chestplate: 'leatherchest',
            arrows: {
                key: 'arrow',
                count: 750
            }
        },
        {
            level: 20,
            weapon: 'bowpine',
            chestplate: 'leatherchest',
            arrows: {
                key: 'arrow',
                count: 1000
            }
        }
    ]
};

export function getSkillLevelForPlayerLevel(playerLevel: number): number {
    if (playerLevel < 10) return 1;
    if (playerLevel < 20) return 2;
    if (playerLevel < 30) return 3;
    if (playerLevel < 40) return 4;

    return 5;
}

export function getSupportedClassAbilityLevel(playerLevel: number): number {
    return Math.min(getSkillLevelForPlayerLevel(playerLevel), MaxSupportedClassAbilityLevel);
}

export function applyClassMultiplier(value: number, multiplier: number): number {
    return Math.max(1, Math.floor(value * multiplier));
}

export function getClassBalance(combatClass: CombatClass): ClassBalance {
    return ClassBalance[combatClass];
}

export function getMovementDelayMultiplier(combatClass: CombatClass): number {
    return 1 / getClassBalance(combatClass).speedMultiplier;
}

export function getStartingClassEquipment(combatClass: CombatClass): ClassEquipmentTier {
    return ClassEquipmentTiers[combatClass][0];
}
