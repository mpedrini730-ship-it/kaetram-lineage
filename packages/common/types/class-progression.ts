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

export interface ClassAbilityProgressionStep {
    level: number;
    key: string;
    name: string;
    description: string;
}

export interface ClassAbilityProgressionBonus {
    damageMultiplier: number;
    healingMultiplier: number;
    thickSkinReductionBonus: number;
    runningSpeedMultiplier: number;
}

export interface ClassPassiveInfo {
    name: string;
    description: string;
    status: 'active' | 'active-limited' | 'prepared';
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
        { key: 'slash', quickSlot: 0 },
        { key: 'powerstrike', quickSlot: 1 },
        { key: 'ironbody', quickSlot: 2 },
        { key: 'taunt', quickSlot: 3 }
    ],
    mage: [
        { key: 'magicbolt', quickSlot: 0 },
        { key: 'fireball', quickSlot: 1 },
        { key: 'heal', quickSlot: 2 },
        { key: 'frost', quickSlot: 3 }
    ],
    archer: [
        { key: 'arrowshot', quickSlot: 0 },
        { key: 'powershot', quickSlot: 1 },
        { key: 'hunterstep', quickSlot: 2 },
        { key: 'slowarrow', quickSlot: 3 }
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
        { level: 1, description: 'Slash, Power Strike, Iron Body e Taunt desbloqueadas.' },
        { level: 10, description: 'Dano do Slash aumentado.' },
        { level: 20, description: 'Dano do Power Strike aumentado.' },
        { level: 30, description: 'Dano do Taunt aumentado.' },
        { level: 40, description: 'Reducao de dano do Iron Body aprimorada.' },
        { level: 50, description: 'Passiva Vitality aprimorada de +5% HP para +8% HP.' }
    ],
    mage: [
        { level: 1, description: 'Magic Bolt, Fireball, Heal e Frost desbloqueadas.' },
        { level: 10, description: 'Dano do Magic Bolt aumentado.' },
        { level: 20, description: 'Dano da Fireball aumentado.' },
        { level: 30, description: 'Dano do Frost aumentado.' },
        { level: 40, description: 'Cura do Heal aprimorada.' },
        { level: 50, description: 'Passiva Mana Control aprimorada de -10% para -12% de custo de mana.' }
    ],
    archer: [
        { level: 1, description: 'Arrow Shot, Power Shot, Hunter Step e Slow Arrow desbloqueadas.' },
        { level: 10, description: 'Dano do Arrow Shot aumentado.' },
        { level: 20, description: 'Dano do Power Shot aumentado.' },
        { level: 30, description: 'Dano do Slow Arrow aumentado.' },
        { level: 40, description: 'Velocidade do Hunter Step aprimorada.' },
        { level: 50, description: 'Passiva Hunter Movement aprimorada de +3% para +5% de velocidade.' }
    ]
};

export const ClassAbilityProgression: Record<CombatClass, ClassAbilityProgressionStep[]> = {
    warrior: [
        { level: 10, key: 'slash', name: 'Slash Grau 2', description: '+9% dano.' },
        { level: 20, key: 'powerstrike', name: 'Power Strike Grau 2', description: '+10% dano.' },
        { level: 30, key: 'taunt', name: 'Taunt Grau 2', description: '+8% dano do efeito limitado.' },
        {
            level: 40,
            key: 'ironbody',
            name: 'Iron Body Grau 2',
            description: '+5% reducao de dano durante o buff.'
        },
        {
            level: 50,
            key: 'vitality',
            name: 'Vitality Grau 2',
            description: 'HP maximo sobe de +5% para +8%.'
        }
    ],
    mage: [
        { level: 10, key: 'magicbolt', name: 'Magic Bolt Grau 2', description: '+9% dano.' },
        { level: 20, key: 'fireball', name: 'Fireball Grau 2', description: '+10% dano.' },
        { level: 30, key: 'frost', name: 'Frost Grau 2', description: '+8% dano do efeito limitado.' },
        { level: 40, key: 'heal', name: 'Heal Grau 2', description: '+10% cura.' },
        {
            level: 50,
            key: 'manacontrol',
            name: 'Mana Control Grau 2',
            description: 'Custo de mana reduzido de 10% para 12%.'
        }
    ],
    archer: [
        { level: 10, key: 'arrowshot', name: 'Arrow Shot Grau 2', description: '+9% dano.' },
        { level: 20, key: 'powershot', name: 'Power Shot Grau 2', description: '+10% dano.' },
        { level: 30, key: 'slowarrow', name: 'Slow Arrow Grau 2', description: '+8% dano do efeito limitado.' },
        {
            level: 40,
            key: 'hunterstep',
            name: 'Hunter Step Grau 2',
            description: '+3% velocidade durante o buff.'
        },
        {
            level: 50,
            key: 'huntermovement',
            name: 'Hunter Movement Grau 2',
            description: 'Velocidade passiva sobe de +3% para +5%.'
        }
    ]
};

export const ClassPassives: Record<CombatClass, string[]> = {
    warrior: ['Heavy Armor Mastery', 'Vitality', 'Melee Training', 'Shield Defense'],
    mage: ['Robe Mastery', 'Mana Control', 'Spell Power', 'Magic Recovery'],
    archer: ['Bow Mastery', 'Critical Eye', 'Light Armor Mastery', 'Hunter Movement']
};

export const ClassPassiveDetails: Record<CombatClass, ClassPassiveInfo[]> = {
    warrior: [
        {
            name: 'Vitality',
            description: 'Aumenta o HP maximo.',
            status: 'active'
        },
        {
            name: 'Heavy Armor Mastery',
            description: 'Aumenta a resistencia do Guerreiro.',
            status: 'active'
        },
        {
            name: 'Melee Training',
            description: 'Aumenta levemente o dano das skills corpo a corpo.',
            status: 'active'
        },
        {
            name: 'Shield Defense',
            description: 'Reduz levemente o dano recebido.',
            status: 'active'
        }
    ],
    mage: [
        {
            name: 'Mana Control',
            description: 'Reduz levemente o custo de mana das skills.',
            status: 'active'
        },
        {
            name: 'Robe Mastery',
            description: 'Aumenta levemente o MP maximo do Mago.',
            status: 'active'
        },
        {
            name: 'Spell Power',
            description: 'Aumenta levemente o dano das magias.',
            status: 'active'
        },
        {
            name: 'Magic Recovery',
            description: 'Melhora levemente o controle de mana.',
            status: 'active'
        }
    ],
    archer: [
        {
            name: 'Hunter Movement',
            description: 'Aumenta levemente a velocidade de movimento.',
            status: 'active'
        },
        {
            name: 'Bow Mastery',
            description: 'Aumenta levemente o dano das skills de arco.',
            status: 'active'
        },
        {
            name: 'Critical Eye',
            description: 'Melhora levemente o dano ofensivo do Arqueiro.',
            status: 'active'
        },
        {
            name: 'Light Armor Mastery',
            description: 'Melhora levemente a sobrevivencia do Arqueiro.',
            status: 'active'
        }
    ]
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

export function getMovementDelayMultiplier(combatClass: CombatClass, playerLevel = 1): number {
    let passiveSpeedMultiplier = combatClass === 'archer' ? (playerLevel >= 50 ? 1.05 : 1.03) : 1;

    return 1 / (getClassBalance(combatClass).speedMultiplier * passiveSpeedMultiplier);
}

export function getStartingClassEquipment(combatClass: CombatClass): ClassEquipmentTier {
    return ClassEquipmentTiers[combatClass][0];
}

export function getClassHitPointsMultiplier(combatClass: CombatClass, playerLevel = 1): number {
    return combatClass === 'warrior' ? (playerLevel >= 50 ? 1.08 : 1.05) : 1;
}

export function getClassAbilityManaCost(combatClass: CombatClass, mana: number, playerLevel = 1): number {
    if (combatClass !== 'mage') return mana;

    return Math.max(1, Math.floor(mana * (playerLevel >= 50 ? 0.88 : 0.9)));
}

export function getClassPassiveDamageTakenMultiplier(combatClass: CombatClass): number {
    if (combatClass === 'warrior') return 0.95;
    if (combatClass === 'mage') return 0.98;
    if (combatClass === 'archer') return 0.98;

    return 1;
}

export function getClassPassiveDamageDealtMultiplier(
    combatClass: CombatClass,
    damageKind: 'melee' | 'magic' | 'archery',
    playerLevel = 1
): number {
    if (combatClass === 'warrior' && damageKind === 'melee') return 1.03;
    if (combatClass === 'mage' && damageKind === 'magic') return playerLevel >= 50 ? 1.05 : 1.03;
    if (combatClass === 'archer' && damageKind === 'archery') return playerLevel >= 50 ? 1.07 : 1.05;

    return 1;
}

export function getClassPassiveManaRecoveryMultiplier(combatClass: CombatClass): number {
    return combatClass === 'mage' ? 2 : 1;
}

export function getClassAbilityProgressionBonus(
    combatClass: CombatClass,
    key: string,
    playerLevel = 1
): ClassAbilityProgressionBonus {
    let bonus: ClassAbilityProgressionBonus = {
        damageMultiplier: 1,
        healingMultiplier: 1,
        thickSkinReductionBonus: 0,
        runningSpeedMultiplier: 1
    };

    for (let step of ClassAbilityProgression[combatClass] || []) {
        if (step.key !== key || playerLevel < step.level) continue;

        switch (key) {
            case 'slash':
            case 'magicbolt':
            case 'arrowshot': {
                bonus.damageMultiplier *= 1.09;
                break;
            }

            case 'powerstrike':
            case 'fireball':
            case 'powershot': {
                bonus.damageMultiplier *= 1.1;
                break;
            }

            case 'taunt':
            case 'frost':
            case 'slowarrow': {
                bonus.damageMultiplier *= 1.08;
                break;
            }

            case 'heal': {
                bonus.healingMultiplier *= 1.1;
                break;
            }

            case 'ironbody': {
                bonus.thickSkinReductionBonus = 0.05;
                break;
            }

            case 'hunterstep': {
                bonus.runningSpeedMultiplier = 0.97;
                break;
            }
        }
    }

    return bonus;
}
